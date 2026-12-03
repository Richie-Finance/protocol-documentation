# Hodler King

![Hodler King](../assets/hodler-king/hodler-king-header.png)

Hodler King is a separate Richie Finance game built around patience, defence, and timing. You enter with the deployment's underlying asset, receive internal game units, and decide when to protect, exit, or join a cooperative round. A position can become attackable when its configured defence timer expires, so the game rewards attention rather than passive holding.

[Open Hodler King](https://www.hodlerking.com/){ .md-button .md-button--primary }

!!! warning "Read the deployment settings first"
    Each game deployment is configured independently. Timers, fees, attack limits, force-exit thresholds, cooperative-round waits, and the sell-curve exponent can all vary. Game units are internal to that deployment; they are not a transferable ERC-20 or an exchange token. Nothing on this page is a promise of profit or a guarantee of redemption value.

## The basic loop

![The Hodler King loop](../assets/hodler-king/hodler-king-loop.png)

1. **Buy in.** Your deposit is added to the loot pile and mints internal units against the deployment's current loot-pile-to-unit ratio. Bootstrap liquidity and units make the opening price well-defined.
2. **Defend.** A qualifying buy can increase your position by the configured minimum percentage and refresh its defence timer. A qualifying sell may also reset the timer when the deployment allows it.
3. **Hold.** Keep monitoring the timer and the current game parameters. When a position is no longer defended, another participant may be able to attack it.
4. **Exit.** A normal sell is priced through the deployment's configured superlinear curve. Larger exits receive a larger share of the loot pile, while the configured fee is taken from the gross payout.

### Why the curve matters

For a sell of `x` units from a total supply of `S`, the contract uses the fraction `f = x / S` and a configured exponent `k > 1`. The gross payout is based on `loot pile × f^k`, before the sell fee. This makes tiny exits comparatively unattractive and rewards participants who understand the current pool size and curve settings.

## Attacks and cooperative rounds

![Attacks and cooperative rounds](../assets/hodler-king/hodler-king-rounds.png)

### Attacks

An attack is only available when the target is attackable and the deployment is not paused. The attacker pays the configured attack fee, which is added to the loot pile. The contract limits how many target units can be seized and how much the attack can increase the attacker's own position. A force exit can then redeem part or all of the victim's remaining position through the same sell curve and fee rules.

### Cooperative exits

Participants can commit units to the active cooperative round. Committed units leave their active balances and are protected from normal attacks while the round is open. After the configured waiting period, anyone can execute the round as one combined sell; each participant then claims their pro-rata share of the net payout. The combined size can access a better point on the curve, but the round still carries price, fee, timing, and smart-contract risk.

## What is and is not part of the current game

- Each deployment supports one underlying asset. To run the game with another asset, a separate deployment is required.
- The loot pile backs normal sells, force exits, and cooperative payouts. It grows from buy-ins and configured fees, and shrinks when redemptions are paid.
- Units are tracked by the game contract and cannot be transferred between players or traded on an exchange.
- Leaderboards, nicknames, and other presentation features may be provided off-chain; they are not required for the on-chain game loop.
- The original design notes describe possible NFT add-ons, but those are not part of the current core mechanics described here.

## Before you play

1. Confirm the official interface and the deployment's contract address.
2. Read the live parameters before depositing: underlying asset, loot pile, unit supply, defence duration, fee rates, curve exponent, attack limits, and cooperative-round timing.
3. Model both a normal exit and a force exit. A displayed unit balance is not the same thing as a guaranteed payout.
4. Keep enough of the underlying asset for fees and gas, and only use an amount you can afford to lose.

Hodler King is experimental game infrastructure. Its rules and outcomes depend on the deployed contract, its configuration, the actions of other players, liquidity, and the underlying asset's price.
