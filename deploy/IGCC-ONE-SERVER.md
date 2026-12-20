# IGCC 2.0 on the "igcc-one" server: setup plan

The new website goes on the Lightsail server **igcc-one** (35.154.222.189,
Mumbai, 8 GB). That server already shows courses.igcc.in and will also run the
IGCC ONE lab app. 8 GB is enough for all three.

The old server **Server1** (13.202.249.81), which runs today's igcc.in, is not
touched at any point in this plan. Nothing here has been run yet.

How to read this: each step says **who** does it. "You" means someone at IGCC
in a browser (Lightsail or Cloudflare). "Server" means typing the commands in
Lightsail's browser SSH for igcc-one (Lightsail > igcc-one > Connect using SSH).
Commands can be pasted one block at a time. Stop and share the output if
anything prints an error.

## How the server is laid out

```
                Cloudflare (orange cloud, hides the server's IP)
                               |
                    igcc-one, ports 80 / 443
                               |
              Caddy  (one, installed on the server)
     ________________|________________________________
    |                       |                         |
courses.igcc.in        www / admin / api .igcc.in    one.igcc.in
(static files)         IGCC 2.0 in Docker            IGCC ONE
/var/www/courses       web 127.0.0.1:3100            (its own ports,
                       api 127.0.0.1:4100             e.g. 3000/4000)
                       Postgres (no port open)
```

- **One Caddy owns ports 80 and 443.** Each site is one small file in
  `/etc/caddy/sites/`. Adding or removing a site never touches the others.
- **IGCC 2.0 runs in Docker** with its own database. Its web and API only
  listen on 127.0.0.1 (not reachable from outside), on 3100 and 4100 so they
  never clash with IGCC ONE. Files: `docker-compose.igcc-one.yml` and
  `Caddyfile.igcc-one` in this folder.
- **IGCC ONE** follows the same pattern when it is deployed: its own folder,
  its own database, a site file `/etc/caddy/sites/igcc-one.caddy`. Its
  `ops/server` setup should be pointed at the shared Caddy instead of starting
  a second one (two programs cannot both own port 443).
- Memory budget: IGCC 2.0 about 1.5 GB, IGCC ONE about 1.5 to 2 GB, Caddy and
  the system under 1 GB. Building the site uses another 2 to 3 GB for a few
  minutes. 8 GB leaves room.

## Step 1. Look before changing anything (Server, read-only)

These commands only show information. Paste them and share the output, so
the next steps match what is really on the server.

```bash
lsb_release -d; free -h; df -h /
sudo ss -ltnp | grep -E ':(80|443|3000|3100|4000|4100|5432)\b'
systemctl is-active caddy nginx apache2 2>/dev/null
command -v docker && sudo docker ps
ls /etc/caddy /etc/nginx/sites-enabled /var/www 2>/dev/null
```

What it tells us: which program shows courses.igcc.in today (Caddy, nginx or
something else), where its files are, whether Docker and IGCC ONE are already
there, and how much disk is free. If courses.igcc.in is served by nginx, step
4 moves it to Caddy (same files, about two minutes of downtime for that page
only). If Caddy is already there, it stays and we only add files.

## Step 2. Safety net (You, Lightsail)

1. Lightsail > igcc-one > Snapshots > **Create snapshot** (name it
   `before-igcc-site`). If anything goes wrong, the whole server can be put
   back to this point.
2. Same page: turn on **Automatic snapshots** (daily, keeps 7). Small monthly
   cost; this is the main server backup from now on.
3. Lightsail > Networking: attach a **static IP** to igcc-one if it does not
   have one yet, so the address never changes on a restart. (If it changes,
   update the Cloudflare records to the new IP.)

## Step 3. Cloudflare (You)

1. **Check the SSL mode first** (SSL/TLS > Overview) and write it down. Do not
   change the zone-wide setting: the old igcc.in may depend on it.
2. SSL/TLS > Origin Server > **Create Certificate**: hostnames `igcc.in` and
   `*.igcc.in`, 15 years, PEM. Keep the page open: the certificate and the
   private key are pasted onto the server in step 4. The key is shown only
   once and is a secret: do not email it or put it in GitHub.
3. If the SSL mode in point 1 is not "Full (strict)": Rules > Configuration
   Rules > create a rule for hostnames `staging.igcc.in`, `api-staging.igcc.in`,
   `admin-staging.igcc.in`, `courses.igcc.in` and (later) `one.igcc.in`, with
   SSL = **Full (strict)**. The old site keeps its current mode.
4. DNS: add **A** records `staging`, `api-staging`, `admin-staging` pointing
   to igcc-one's IP, **Proxied** (orange cloud).
5. DNS: switch `courses` to **Proxied** (orange cloud) right after step 4 is
   done. It is "DNS only" today, which shows the server's real IP to anyone.

## Step 4. One Caddy for all sites (Server)

Install Docker and Caddy if step 1 showed they are missing:

```bash
# Docker (official script), then let it start on boot
curl -fsSL https://get.docker.com | sudo sh
sudo systemctl enable --now docker

# Caddy (official package)
sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https curl
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt update && sudo apt install -y caddy
```

Save the Cloudflare origin certificate (from step 3.2):

```bash
sudo nano /etc/caddy/cf-origin.pem   # paste "Origin Certificate", Ctrl+O, Enter, Ctrl+X
sudo nano /etc/caddy/cf-origin.key   # paste "Private Key", save the same way
sudo chown root:caddy /etc/caddy/cf-origin.*; sudo chmod 640 /etc/caddy/cf-origin.*
sudo mkdir -p /etc/caddy/sites
```

Main Caddy file (`sudo nano /etc/caddy/Caddyfile`, replace its contents).
The `trusted_proxies` line is the same Cloudflare list as in `deploy/Caddyfile`:

```
{
	email admin@igcc.in
	servers {
		trusted_proxies static 173.245.48.0/20 103.21.244.0/22 103.22.200.0/22 103.31.4.0/22 141.101.64.0/18 108.162.192.0/18 190.93.240.0/20 188.114.96.0/20 197.234.240.0/22 198.41.128.0/17 162.158.0.0/15 104.16.0.0/13 104.24.0.0/14 172.64.0.0/13 131.0.72.0/22 2400:cb00::/32 2606:4700::/32 2803:f800::/32 2405:b500::/32 2405:8100::/32 2a06:98c0::/29 2c0f:f248::/32
		client_ip_headers CF-Connecting-IP
	}
}
import /etc/caddy/sites/*.caddy
```

courses.igcc.in site file (`sudo nano /etc/caddy/sites/courses.caddy`). Use
the folder step 1 found; `/var/www/courses` is only an example:

```
courses.igcc.in {
	tls /etc/caddy/cf-origin.pem /etc/caddy/cf-origin.key
	root * /var/www/courses
	file_server
	encode zstd gzip
}
```

If nginx served courses.igcc.in, stop it now, then start Caddy:

```bash
sudo systemctl disable --now nginx     # only if step 1 showed nginx
sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload-or-restart caddy
```

Then switch `courses` to Proxied in Cloudflare (step 3.5) and open
https://courses.igcc.in to check it.

## Step 5. Put the new site on (Server, staging only)

```bash
sudo mkdir -p /opt/igcc-site && sudo chown $USER /opt/igcc-site
git clone https://github.com/ezstrategy/IGCC.git /opt/igcc-site
cd /opt/igcc-site/deploy
cp .env.example .env && chmod 600 .env
```

The repository is private, so `git clone` asks for a GitHub login. Use a
read-only **fine-grained token** (GitHub > Settings > Developer settings >
Fine-grained tokens, this repository only, Contents: Read) as the password.

Fill in `.env` (`nano .env`):

- Un-comment `COMPOSE_FILE=docker-compose.yml:docker-compose.igcc-one.yml`.
- `POSTGRES_PASSWORD`, `JWT_SECRET`, `HASH_SALT`: each a new value from
  `openssl rand -hex 32`. Never reuse anything from the old server.
- `PUBLIC_API_URL=https://api-staging.igcc.in`,
  `CORS_ORIGINS=https://staging.igcc.in,https://admin-staging.igcc.in`.
- Turnstile keys and the Zoho mail line (see CUTOVER.md step 0).
- Keep `VERIFY_ENABLED=false`, `VERIFY_SOURCE=none`, `ALLOW_INDEXING=false`.

Start it, set up the database and the first admin:

```bash
docker compose up -d --build                 # first build takes 5 to 10 minutes
docker compose exec api npx prisma migrate deploy
docker compose exec -e ADMIN_EMAIL=you@igcc.in -e ADMIN_PASSWORD='a long password' api node dist/cli/create-admin.js
sudo cp Caddyfile.igcc-one /etc/caddy/sites/igcc-site.caddy
sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy
```

Open https://staging.igcc.in and https://admin-staging.igcc.in, sign in,
set up the authenticator app, and enter the course batches.

To update the site later: `cd /opt/igcc-site && git pull && cd deploy && docker compose up -d --build`.

## Step 6. Backups (Server)

Lightsail snapshots (step 2) cover the whole server. The nightly database
dump adds a small file that can be restored on its own:

```bash
sudo crontab -e
# add this line, save:
30 1 * * * /opt/igcc-site/deploy/backup.sh >> /var/log/igcc-backup.log 2>&1
```

Run it once by hand (`sudo /opt/igcc-site/deploy/backup.sh`) and check that a
file appears in `/var/backups/igcc`. Copying these files off the server
(for example to a new S3 bucket with its own new key) is recommended; it can
be added once the site is live.

Test one restore on staging before launch (CUTOVER.md, Acceptance).

## Step 7. Certificate checks (QR codes) without touching Server1

Today, QR codes on printed reports open `igcc.in/certificate/{number}`, and
the certificates live in the old site's MySQL on Server1. Staff also issue
certificates in the old admin at `igcc.in/login`. Both must keep working
after igcc.in moves.

Plan for launch, with no change on Server1:

1. You, Cloudflare: add an A record **`old`** → 13.202.249.81, Proxied. This
   only adds a name; Server1 itself is unchanged.
2. Test before launch: https://old.igcc.in/certificate/{a real number} and
   https://old.igcc.in/login must open the old pages. (If they do not, the old
   server's web settings only answer to igcc.in, and we decide next steps
   together; nothing is changed on it without your say-so.)
3. At launch, the new site sends `/certificate/{number}` to
   `old.igcc.in/certificate/{number}`, and its Verify page links there too.
   Staff use `old.igcc.in/login` to issue certificates. (Small code change in
   the new site before launch; listed in the checklist below.)

Later, when you are ready: give the new site its own read-only connection to
the certificate database (CUTOVER.md step 2) so results show in the new
design, or move certificates into IGCC ONE. Either needs a change on Server1
or a data move, so it waits for your go-ahead.

## Step 8. Launch day (You + Server, needs IGCC's go-ahead)

1. A day before: in Cloudflare, nothing to lower (proxied records switch
   within seconds), but check that `old.igcc.in` works (step 7).
2. Server: in `/etc/caddy/sites/igcc-site.caddy` uncomment the live hostnames;
   in `.env` set `PUBLIC_API_URL=https://api.igcc.in`, remove `CORS_ORIGINS`
   (the default is the live hostnames), set `ALLOW_INDEXING=true`; then
   `docker compose up -d --build` and `sudo systemctl reload caddy`.
3. Cloudflare: Configuration Rule (step 3.3) add `igcc.in`, `www.igcc.in`,
   `api.igcc.in`, `admin.igcc.in`, `verify.igcc.in`, `academy.igcc.in` with
   Full (strict), if the zone is not already on it.
4. Cloudflare DNS: point `igcc.in` and `www` to igcc-one's IP (Proxied), and
   add `api`, `admin`, `verify`, `academy` the same way.
5. Check: home page, a QR link from a real report, an enquiry, admin sign-in,
   old.igcc.in/login.
6. Submit the sitemap in Google Search Console (SECURITY.md, SEO).

**Going back:** point `igcc.in` and `www` in Cloudflare back to
13.202.249.81. Server1 was never changed, so the old site works as before.

## Step 9. After launch (You, Lightsail)

- Lightsail > igcc-one > Networking: for ports 80 and 443, "Restrict to IP
  address" with Cloudflare's ranges (https://www.cloudflare.com/ips/), once
  every name on this server (courses, one, www…) is Proxied. SSH: restrict
  to Lightsail's browser SSH or your office IP.
- Server: `sudo apt install -y unattended-upgrades` for automatic security
  updates.
- When the old site is finally switched off: see SECURITY.md, "Current
  www.igcc.in", for the old keys and passwords to retire.

## Checklist before launch

- [ ] Step 1 output shared and reviewed
- [ ] Snapshot taken, automatic snapshots on, static IP attached
- [ ] courses.igcc.in on the shared Caddy and Proxied
- [ ] Staging running, admin with 2FA, courses entered
- [ ] Nightly backup running, one restore tested
- [ ] old.igcc.in/certificate/{n} and old.igcc.in/login tested
- [ ] New site: `/certificate/{number}` and the Verify page point to old.igcc.in
- [ ] IGCC ONE's deploy adjusted to use the shared Caddy (before it goes live)
- [ ] CUTOVER.md acceptance items signed off
