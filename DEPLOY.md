# Deployment Guide (Docker)

This guide assumes you have a fresh Ubuntu server.

## Prerequisites

- Ubuntu Server
- SSH Access
- Root or sudo privileges

## 1. Install Docker and Docker Compose

Connect to your server and run:

```bash
# Add Docker's official GPG key:
sudo apt-get update
sudo apt-get install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

# Add the repository to Apt sources:
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt-get update

# Install Docker packages:
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# Verify installation
sudo docker run hello-world
```

## 2. Upload Your Code

You can use `git` to clone your repo, or `scp` to upload files.
Assuming you are in your app directory on the server:

```bash
# Example if using git
git clone <your-repo-url>
cd propelliq-ai
```

## 3. Start the Application

Run the following command to build and start the container in the background:

```bash
sudo docker compose up -d --build
```

## 4. Firewall Configuration

Ensure port 3005 is open.

```bash
# If using UFW
sudo ufw allow 3005/tcp
sudo ufw reload
```

**Your app should now be accessible at `http://<your-server-ip>:3005`**

## Managing the App

- **Stop:** `sudo docker compose down`
- **Restart:** `sudo docker compose restart`
- **View Logs:** `sudo docker compose logs -f`
