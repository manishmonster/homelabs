# Home Lab
 
My self-hosted home server, built to teach myself Docker, containerization and networking, and to keep my essential backups under my own control instead of relying on big tech.
 
## About
 
I started my home lab journey in 2025. At first it was just my Windows 11 laptop running an Ubuntu Server VM as a temporary home server. After five months I bought a mini PC, which is my current setup.
 
The main goal was, and still is, to learn: Docker, containers, networking and everything that comes with running your own services. Along the way I moved back to Nepal and fully switched to Linux, and I enjoy solving the problems that come up.
 
## Current Hardware
 
| Component | Spec |
|-----------|------|
| CPU | Intel i5 |
| RAM | 8 GB DDR4 |
| Storage | 2 TB external SSD |
| OS | Linux |
| Router | GL.iNet GL-AXT1800 (Slate AX) |
 
## Services
 
Everything runs in Docker containers.
 
| Service | Purpose |
|---------|---------|
| Jellyfin | Media server |
| Immich | Self-hosted photo and video backup |
| Trilium Notes | Self-hosted note taking |
| Sonarr | TV show collection manager |
| Radarr | Movie collection manager |
| Lidarr | Music collection manager |
| Chaptarr | Book and audiobook collection manager |
| qBittorrent | Download client for the media apps |
| Watchtower | Automatic container updates |
| Home Assistant | Home automation |
| Nginx | Reverse proxy, so apps are reached by name over HTTPS |
| Duck DNS | Dynamic DNS for friendly domain names |
| Password manager | Self-hosted password storage |
| Cloudflare Tunnel | Access to containers from outside my network, without opening ports |
| NetBird | Client-based VPN for containers that Cloudflare's policy limits |
| Glance | Dashboard to monitor everything in one place |
| AdGuard Home | Network-wide ad blocking (runs on the router) |
 
## Network Layout
 
The server sits behind my own router, which sits behind the ISP router (a double NAT setup).
 
```
         Away from home
   +------------+-------------+
   |                          |
Cloudflare Tunnel        NetBird VPN
(most containers)   (containers Cloudflare restricts)
   |                          |
   +------------+-------------+
                |
             Internet
                |
           ISP router
                |
 GL.iNet router (port forwarding, AdGuard Home)
                |
 Home server (Docker containers, Nginx reverse proxy)
                ^
                |
        At home: direct over the local network
```
 
- Services are reached on my local network through port forwarding on my own router.
- Nginx handles routing to each container by domain name, so only ports 80 and 443 need forwarding.
- A small script on the router keeps the Duck DNS record pointing at the router's WAN address.
- Cloudflare Tunnel gives me access to most containers from outside my network, with no open ports.
- For containers that Cloudflare's policy restricts (such as media streaming), I connect over NetBird, a client-based VPN.
## What I've Learned
 
- Running and managing multiple services with Docker
- Reverse proxying with Nginx and HTTPS certificates
- Working around double NAT and port forwarding
- Dynamic DNS and DNS-based ad blocking
- Basic Linux administration and scripting with cron and shell scripts
- Monitoring services with a dashboard
## Roadmap
 
- [ ] Expand the RAM
- [ ] Upgrade to a bigger machine
- [ ] Upgrade the external storage
- [ ] Build a NAS
- [ ] Add a VPS for a faster connection
- [ ] Add an inverter for safety and risk management
- [ ] Get faster internet
- [ ] Buy an additional PC for backups
## Notes
 
This is a learning project and it keeps changing. If you have suggestions or spot something I could do better, feel free to open an issue.
 