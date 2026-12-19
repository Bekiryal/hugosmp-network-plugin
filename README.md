# HugoSMP Network Manager Plugin 1.2

Network profile controls for the HugoSMP launcher. The plugin worker remains sandboxed; configuration files are stored separately and all tunnel commands are mediated by the authenticated Core broker.

## Current supported integration

- Windows 10/11: WireGuard for Windows using `wireguard.exe /installtunnelservice` and `/uninstalltunnelservice`.
- Linux: WireGuard via `wg-quick up/down`.
- OpenVPN CLI support is exposed by the Core broker when installed.
- Profile metadata is persisted in per-plugin storage; uninstalling the plugin does not remove Minecraft accounts or bot settings.

Administrator/root privileges are required only to create/remove a system tunnel. The operating system's normal elevation mechanism is used. Do not use this plugin for IP rotation or to bypass server rules.

## Install / remove

Install and activate from the launcher's Plugin Manager. Disable the plugin there before uninstalling. Profile metadata is retained by the Core so accidental removal does not delete user settings. Remove VPN profiles/tunnels through the Network Manager before uninstalling.

## Profile setup

Install the official WireGuard or OpenVPN client, obtain a configuration from your provider, and keep the file in a private local folder. Never send a config containing a private key or credentials to anyone. Add its local path in Network Manager. Free VPN plans may restrict simultaneous connections.

## Troubleshooting

- `client not found`: install the provider's required official client.
- permission denied: retry and approve the Windows UAC/Linux sudo prompt.
- tunnel exists: disconnect/remove its prior service before reconnecting.
- no public IP/location: provider or local DNS/network policy may not expose it.

Test coverage is limited to Windows 11 Core syntax/build at this stage. Ubuntu, Debian, Arch Linux, Windows 10, DNS leak prevention and real tunnel failover require platform testing with provider profiles.
