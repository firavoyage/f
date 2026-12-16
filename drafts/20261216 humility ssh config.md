# . `.ssh/config`

```
Host twitter
    HostName 100.68.9.245
    User root
    Port 22
    IdentityFile /home/fira/.ssh/id_ed25519
    IdentitiesOnly yes
    ServerAliveInterval 60
    ServerAliveCountMax 3
Host t
    HostName 2001:19f0:4000:415c:5400:07ff:fe00:3619
    User root
    PreferredAuthentications password
    PubkeyAuthentication no
    StrictHostKeyChecking no
Host t
    HostName 2001:19f0:4000:415c:5400:07ff:fe00:3619
    User root
    PreferredAuthentications password
    PubkeyAuthentication no
    StrictHostKeyChecking no
Host t
    HostName 2001:19f0:4000:415c:5400:07ff:fe00:3619
    AddressFamily inet6
    User root
    StrictHostKeyChecking no
Host t
    HostName 2001:19f0:4000:415c:5400:07ff:fe00:3619
    User root
    AddressFamily inet6
    StrictHostKeyChecking no
    UserKnownHostsFile /dev/null
    PreferredAuthentications password
    PubkeyAuthentication no
    NumberOfPasswordPrompts 1
Host t
    HostName 2001:19f0:4000:415c:5400:07ff:fe00:3619
    AddressFamily inet6
    User root
    IdentityFile ~/.ssh/id_ed25519
    StrictHostKeyChecking no
    UserKnownHostsFile /dev/null
Host *
    StrictHostKeyChecking no
    UserKnownHostsFile /dev/null
    GlobalKnownHostsFile /dev/null
    LogLevel ERROR

```

```
Host *
    StrictHostKeyChecking no
    UserKnownHostsFile /dev/null
    GlobalKnownHostsFile /dev/null
    LogLevel ERROR
```

(cleared all other files in .ssh)

# . `.zshrc`

```
vps() {
    SSHPASS="$vps_password" sshpass -e ssh \
        -o StrictHostKeyChecking=no \
        -o UserKnownHostsFile=/dev/null \
        "root@$vps_ip" "$@"
}

vps_sync() {
    SSHPASS="$vps_password" rsync \
        -avz --progress \
        -e "sshpass -e ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null" \
        "$1" "root@$vps_ip:$2"
}
```

# . thinking

destroyed vultr vps.

pw on session history is now irrelevant.

what a charge. yeah it's negligible. but i really never used it.

---

terminate all api keys on openrouter as well.

and have a new one for pi agent.

and a new one for humility.

and a new one for all other testing stuff.

---

interesting

> OpenRouter revoked this key because it was exposed on GitHub.
> Revoked Dec 12, 2026, 12:32 AM

some, already, anyway?

even if i check "it's false positive" on github?

(for dsh and humility)

---

for exa i guess it's irrelevant.

it's free coupon by email.

---
