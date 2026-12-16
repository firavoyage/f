# . sh

interesting, it's the same ip as i destroy and reorder one.

```sh
mkdir -p ~/.vnc
sudo tee ~/.vnc/xstartup > /dev/null << 'EOF'
#!/bin/sh
unset SESSION_MANAGER
unset DBUS_SESSION_BUS_ADDRESS
exec startxfce4
EOF
```

# . script

```sh
sudo ufw disable
# 1. Install XFCE, D-Bus, and noVNC web proxy
apt update && apt install -y xfce4 xfce4-goodies dbus-x11 novnc websockify

# 2. Ensure the TigerVNC xstartup script exists and is executable
mkdir -p ~/.config/tigervnc
cat << 'EOF' > ~/.config/tigervnc/xstartup
#!/bin/sh
unset SESSION_MANAGER
unset DBUS_SESSION_BUS_ADDRESS
exec startxfce4
EOF
chmod +x ~/.config/tigervnc/xstartup

# 3. Clean up any stale VNC locks and start the VNC server on port 5901
tigervncserver -kill :1 2>/dev/null || true
tigervncserver :1 -localhost yes -geometry 1280x720 -depth 24

# 4. Start noVNC on port 6080 in the background
websockify -D --web=/usr/share/novnc/ 6080 localhost:5901
```


