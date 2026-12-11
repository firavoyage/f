# . sh

```
 ~ % ip route | grep default
default via 10.110.207.254 dev wlp1s0 proto dhcp src 10.110.194.37 metric 20600
```

```
 ~ % nmcli connection show

NAME             UUID                                  TYPE      DEVICE
f                2fe3bfe2-56e3-4a7a-8ed4-dac7ec1e4560  wifi      wlp1s0
Meta             b57a9774-38e6-4d58-bb04-5a3b5552cf58  tun       Meta
br-48d0aff2d65e  41f9932d-1165-4606-80c3-d70feb2941e4  bridge    br-48d0aff2d65e
br-ad963a264299  486ede98-cb97-40dc-8f99-06cf72118fa8  bridge    br-ad963a264299
docker0          da1f68f0-8ce3-4960-a8f6-b8078c2feaa5  bridge    docker0
lo               21b6f3f2-81a6-478e-9801-cdc72e11e9a7  loopback  lo
virbr0           1fc180b7-5e3d-4ef7-b637-e12d764fc1d5  bridge    virbr0
CMCC-2x7b-5G     3b7cbb1a-7191-44a9-8bb1-0536d0fc9bb3  wifi      --
HUAZHU-JiHotel   93a37c3f-574d-4074-9f2a-f614f158ecd7  wifi      --
SLHatchobori     c5236583-ee95-4d4d-901e-372d19027fc2  wifi      --
SSID-CD4D16      9799150f-7305-4d66-9eb4-e3666064376c  wifi      --
USST             6992257d-0d6a-4c94-9eed-29d3acb045a8  wifi      --
璞山烧肉屋       5c54e655-3579-450a-82a2-943df8ff96a1  wifi      --
申三104          fefc6565-55bc-444b-b44b-9c41e9eaa7a1  wifi      --
 ~ % nmcli connection modify "USST" wifi.cloned-mac-address 14:0b:9e:5a:87:05

 ~ % nmcli connection down "USST" && nmcli connection up "USST"

Error: 'USST' is not an active connection.
Error: no active connection provided.
 ~ % nmcli connection down "USST" && nmcli connection up "USST"

Connection 'USST' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/68)
Connection successfully activated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/69)
```

for some reason, the portal works after up down

well, not really reliable. it seems.

failed (after?) a ustc speedtest.

---

worked after a few secs

before down again...

---

so damn weird.

well, how could i use it for agentic coding?

rather move to dorm.

> it occasionally works

# can you set your mac to a specific mac on wifi network on Ubuntu

2:12 AM

### can you set your mac to a specific mac on wifi network on Ubuntu

 \[Highlight start\] **Yes, you can assign a specific MAC address to an individual Wi-Fi network in Ubuntu** using [NetworkManager](https://documentation.ubuntu.com/core/explanation/system-snaps/network-manager/) \[Highlight end\] . This keeps your custom address saved for that specific network without affecting your other connections. [](https://discourse.ubuntu.com/t/mac-address-randomization/87966)

#### Option 1: Using the Terminal (`nmcli`)

This is the fastest method and works on any Ubuntu desktop or server running NetworkManager. [](https://discourse.ubuntu.com/t/mac-address-randomization/87966)

1. **Find your saved Wi-Fi connection name.**  
bash  
```  
nmcli connection show  
```  

2. **Assign the custom MAC address** to that specific network profile (replace `<Wi-Fi_Name>` and `<XX:XX:XX:XX:XX:XX>` with your details).  
bash  
```  
nmcli connection modify "<Wi-Fi_Name>" wifi.cloned-mac-address <XX:XX:XX:XX:XX:XX>  
```  

3. **Reconnect to the Wi-Fi network** so the new address takes effect. [](https://discourse.ubuntu.com/t/mac-address-randomization/87966)  
bash  
```  
nmcli connection down "<Wi-Fi_Name>" && nmcli connection up "<Wi-Fi_Name>"  
```  


#### Option 2: Using the Graphical Interface

If you prefer a visual menu, Ubuntu's built-in settings let you configure this per network. 

1. **Open Network Settings.** Go to **Settings** \> **Wi-Fi** (or run `nm-connection-editor` in the terminal for the classic network editor).
2. **Open the network profile.** Click the **gear icon** next to your specific Wi-Fi network.
3. **Enter the MAC address.** Under the **Identity** tab (or **Wi-Fi** tab in `nm-connection-editor`), locate the **Cloned Address** field and type your desired MAC address.
4. **Save and reconnect.** Click **Apply**, then toggle your Wi-Fi off and back on. [](https://askubuntu.com/questions/1546544/how-to-default-to-a-random-mac-address-for-new-wifi-connections)

#### Helpful Tips

* **Verify the change.** Run `ip link show` in the terminal to confirm your wireless interface (usually starting with `wl`) is actively broadcasting the new address.
* **Use valid unicast formats.** If you are making up a custom address rather than copying a specific hardware MAC, ensure the second character of the first byte is `2`, `6`, `A`, or `E` (for example, `02:xx:xx:xx:xx:xx`). Otherwise, your Wi-Fi driver may reject the address.
* **Revert to default.** To return to your hardware MAC address later, run `nmcli connection modify "<Wi-Fi_Name>" wifi.cloned-mac-address permanent`. [](https://discourse.ubuntu.com/t/mac-address-randomization/87966)

If you run into any errors applying the address, let me know your **Ubuntu version** or share the **terminal output** so I can help troubleshoot.

+2

## Can you use your phone mac to reuse login or how to trigger the login phone on laptop

Can you use your phone mac to reuse login or how to trigger the login phone on laptop

2:13 AM

### Can you use your phone mac to reuse login or how to trigger the login phone on laptop

 \[Highlight start\] **Yes, cloning your phone's MAC address on your laptop can sometimes bypass a captive portal login, or you can manually trigger the login page in your laptop's browser.** \[Highlight end\] 

However, cloning a MAC address only works if the network tracks authenticated devices strictly by MAC address rather than browser cookies or device fingerprinting, and you must disconnect your phone first.

#### Option 1: Trigger the Captive Portal Login on Your Laptop

If you just want the standard Wi-Fi login screen to pop up on Ubuntu without cloning anything, try these steps:

1. **Visit a non-encrypted HTTP site.** Modern websites use HTTPS, which blocks captive portals from redirecting you. Open your browser and navigate to `http://neverssl.com` or `http://apple.com`.
2. **Navigate to the router's gateway.** Open a terminal and run `ip route | grep default` to find your gateway IP (usually something like `192.168.1.1` or `10.0.0.1`). Type `http://` followed by that IP into your browser's address bar.
3. **Temporarily disable custom DNS.** If you use custom DNS servers (like `1.1.1.1` or `8.8.8.8`) or a VPN, turn them off until you complete the login page.

#### Option 2: Reuse Your Phone's Session via MAC Cloning

If the portal is broken on Linux or requires an app/SMS verification you already completed on your phone, you can transfer the session:

1. **Find your phone's network-specific MAC address.** Most modern phones randomize their MAC address for each Wi-Fi network. Check your phone's **Wi-Fi settings** \> tap the **gear/info icon** next to the connected network > look for **MAC address** (or **Private Wi-Fi Address**).
2. **Disconnect your phone from the Wi-Fi.** Turn off Wi-Fi on your phone. If both devices are on the network with the exact same MAC address simultaneously, it will cause an IP conflict and drop both connections.
3. **Apply the MAC to your Ubuntu profile.** Use the `nmcli` command or the Ubuntu Wi-Fi settings menu to set your laptop's cloned MAC address to match your phone's, then reconnect.

_Note: Some strict networks (like hotels, airlines, or enterprise portals) tie sessions to HTTP cookies, user-agent strings, or single-device tokens, which will force a new login even if the MAC address matches._

If the login page still refuses to load, let me know:

* Any **error message** your browser shows
* Whether you are using a **VPN or custom DNS**

I can help you force the redirect.

## does such mac clone persist

does such mac clone persist

2:23 AM

### does such mac clone persist

 \[Highlight start\] **Yes, a MAC address set through NetworkManager (`nmcli` or Ubuntu Settings) persists across reboots and reconnects** for that specific Wi-Fi network \[Highlight end\] .

Because NetworkManager saves this setting directly to the network's configuration file (located in `/etc/NetworkManager/system-connections/`), your laptop will automatically apply that cloned MAC address every time it connects to that particular Wi-Fi network.

#### Important Caveats to Keep in Mind

* **Network-specific:** The cloned MAC only applies to the exact Wi-Fi profile you modified. When you connect to other Wi-Fi networks, Ubuntu will use its default behavior (usually a randomized MAC during scanning and your permanent hardware MAC when connected).
* **Forget network resets it:** If you click "Forget" on that Wi-Fi network in Ubuntu and reconnect later, a new profile is created and the cloned MAC will be gone.
* **Temporary alternative (`ip link`):** If you had used low-level commands like `sudo ip link set dev wlan0 address ...` instead of NetworkManager, the change would _not_ persist and would reset immediately upon rebooting.

#### How to Undo It Later

Whenever you are done using that network or no longer need to mimic your phone, you can reset it back to normal:

bash

```
nmcli connection modify "<Wi-Fi_Name>" wifi.cloned-mac-address permanent

```



_(Or simply clear the **Cloned Address** field in your Ubuntu Wi-Fi settings)._

If you'd like to verify that your saved configuration file is properly locked in, let me know your **Ubuntu version** and I can give you the exact command to inspect the profile.
