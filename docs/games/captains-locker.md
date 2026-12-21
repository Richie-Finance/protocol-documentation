# The Captain’s Locker

In the Captain’s Locker, you deposit **RICH** or **CASH** in exchange for shares. Over time shares are vested back to you with the potential to earn up to 300% your initial deposit back. Deposits, claims and contributions to the pool change how many tokens each share is worth and overtime your shares will be able to claim more of the CASH or RICH in the pool.

Each Locker also has a daily prize for the **largest single deposit**.

!!! warning "Draft · Deposits are irreversible"
    **You cannot unstake or withdraw your original deposit.** Claiming uses up shares, and you may receive less than you put in. Your shares unlock over **30 days**. Over time, you can earn **up to 300% on your tracked cost** before your position becomes eligible for closeout. This potential gain is measured before fees and is never guaranteed. Another player can close your position under the [closeout rule](#when-can-another-player-close-my-position).

## Choose a Locker

Both Lockers have the same opening time on PulseChain, **21 December 2026 at 22:00 UTC**. Each uses its own token for deposits, claims and prizes.

<figure markdown="span">
  [![The RICH Locker before launch, with the RICH and CASH selectors, deposit form, position and daily prize.](../assets/captains-locker/locker-overview.png){ width="1270" height="1089" loading="lazy" decoding="async" }](../assets/captains-locker/locker-overview.png "Open the Locker screenshot at full size"){ target="_blank" rel="noopener" }
  <figcaption>The RICH Locker before launch. The countdown and balances are a snapshot. In the current app, use <strong>Connect</strong> in the site navigation.</figcaption>
</figure>

| Contract | PulseChain address |
| --- | --- |
| **RICH Locker** | [0xC2F15A94DB03338EbA8dEd871cCc3df761143D68](https://scan.pulsechain.com/address/0xC2F15A94DB03338EbA8dEd871cCc3df761143D68){.locker-address} |
| **RICH daily prize** | [0x6202B641Fdf96137D5C4bAaDE56d5E768951cb91](https://scan.pulsechain.com/address/0x6202B641Fdf96137D5C4bAaDE56d5E768951cb91){.locker-address} |
| **CASH Locker** | [0xf14cDBeB94E15C1ce9eF24e522ce8E4F79cA77E8](https://scan.pulsechain.com/address/0xf14cDBeB94E15C1ce9eF24e522ce8E4F79cA77E8){.locker-address} |
| **CASH daily prize** | [0xB301BA76496979CDCd19F52a94A66D417D4Da48C](https://scan.pulsechain.com/address/0xB301BA76496979CDCd19F52a94A66D417D4Da48C){.locker-address} |

Approve only the Locker for the token you want to deposit. The prize contract handles prize claims. Never transfer tokens directly to either address.

You can play in both. Each Locker has its own shares, token balance, release period and prize pot.

Two schedules matter when you enter.

* **Your release period** starts when you deposit. It determines how many shares you can redeem. Both Lockers release shares over **30 days**.
* **The prize round** lasts 24 hours. Each round ends at **22:00 UTC**. Everyone in a Locker shares the same deadline. Depositing near the deadline still gives your shares their full release period.

## Where your deposit goes

Here’s what happens to **100 RICH**. The CASH Locker uses the same percentages.

<figure markdown="span">
  [![Of 100 RICH, 90 buys shares, 5 boosts the pool, 1.5 funds the daily prize, 1.5 goes to the referral allocation, and 1 each goes to the treasury and partner.](../assets/captains-locker/deposit-split.png){ width="1672" height="941" loading="lazy" decoding="async" }](../assets/captains-locker/deposit-split.png "Open the deposit breakdown at full size"){ target="_blank" rel="noopener" }
  <figcaption>The percentages use the full 100 RICH deposit. The same split applies to CASH.</figcaption>
</figure>

| Destination | Share | Amount | What it does |
| --- | ---: | ---: | --- |
| Your position | 90% | 90 RICH | Buys shares at the price calculated for your deposit. |
| Pool bonus | 5% | 5 RICH | Adds to the tokens backing the pool’s shares increasing the share price for everyone. |
| Daily prize | 1.5% | 1.5 RICH | Goes to this Locker’s prize pot. |
| Referral | 1.5% | 1.5 RICH | Goes to your referrer, or to the treasury if you have none. |
| Treasury | 1% | 1 RICH | Goes to the treasury wallet. |
| Partner | 1% | 1 RICH | Goes to the same treasury wallet on both deployments. |

**Referrals.** The first eligible referrer you choose receives the referral portion of that deposit and every later deposit while your position is open. If you enter without a referrer, you can add one later. You cannot refer yourself. Once the position ends, your next deposit starts fresh.

## Why two equal deposits can buy different shares

A share records your portion of the Locker. You can't trade it or transfer it to another wallet. Its value depends on how many tokens back all the shares in that Locker.

**Your position before fees = your shares ÷ total shares × tokens backing the pool**

Imagine Alice and Bob each deposit 100 RICH, one after the other, with no outside contributions.

1. **Alice enters an empty Locker.** Her 90 RICH buys 90 shares. With the 5 RICH pool bonus, those shares have 95 RICH behind them.
2. **Bob deposits next.** The Locker adds his 5 RICH bonus before pricing his shares. The existing 90 shares now have 100 RICH behind them.
3. **Bob buys 81 shares.** His 90 RICH buys shares at the new price of 100 ÷ 90 RICH per share. The pool now holds 190 RICH for 171 shares.

| Player | Deposit | Shares held | Value before claim fees |
| --- | ---: | ---: | ---: |
| Alice | 100 RICH | 90 | 100 RICH |
| Bob | 100 RICH | 81 | 90 RICH |

Alice’s share count stayed the same. The value of each share rose because Bob’s bonus entered the pool. Claim fees can also increase the value of the remaining shares. The Locker never mints RICH or CASH, and there is no guaranteed return.

## The Captain’s Contribution

Anyone can add RICH to the RICH Locker or CASH to the CASH Locker to benefit the people holding shares. **A contribution is a permanent gift to the pool.** The contributor receives no new shares or prize entry. The full amount goes toward rewards, with no deposit fee or referral payment. The Treasury will commit an initial contribution to both pools and may do so periodically.

Each contribution releases gradually over **30 active days**. The clock runs only while someone holds shares. If everyone leaves, the remaining tokens wait for the next deposit. Adding more funding starts a separate schedule and leaves earlier ones unchanged.

Suppose someone contributes **30,000 CASH over 30 active days**. The pool’s backing increases by 1,000 CASH per full active day. If you hold 10% of all shares throughout that day, the contribution adds 100 CASH to your position’s value before fees. Actual amounts depend on funding and the Locker’s settings.

* If you are the only holder, all rewards released during that time increase the value of your shares.
* If you join later, the share price already includes earlier rewards. You participate in future releases.
* Rewards increase share value without speeding up your claims. This can bring your position closer to the [closeout threshold](#when-can-another-player-close-my-position).

## Claim, wait or compound?

Shares become available continuously. Halfway through a fresh release period, half of the scheduled shares are available if you haven't taken another action.

<figure markdown="span">
  [![For a fresh position of 90 shares, zero are unlocked at deposit, 45 after 15 days and all 90 after 30 days.](../assets/captains-locker/share-unlocks.png){ width="1672" height="941" loading="lazy" decoding="async" }](../assets/captains-locker/share-unlocks.png "Open the share release timeline at full size"){ target="_blank" rel="noopener" }
  <figcaption>This example assumes you wait without claiming, compounding or depositing again. The token value of each share can change.</figcaption>
</figure>

| Action | What you receive now | What happens next |
| --- | --- | --- |
| **Claim** | The value of all available shares, less a 5% fee. | The Locker removes the redeemed shares. The rest keep their original release schedule. |
| **Wait** | No payment. | Available shares accumulate until you can claim your whole balance. Their token value can change. |
| **Compound** | No payment. You keep all your shares. | The available amount resets to zero. Release restarts at the same rate and the Locker updates your tracked cost for closeouts. |
| **Deposit again** | New shares for the new deposit. | The Locker first compounds any available shares. Your old and new shares then start one fresh release period together. |

**Compounding creates no extra redeemable shares.** If you have 90 shares and 45 are available, compounding leaves you with 90 shares and zero available right away. Waiting leaves you with the same 90 shares and 45 still available. However compounding saves your position from being closed out by another user.

### What would my first claim pay?

Suppose you deposit **100 CASH** into an empty Locker and nobody else enters. Your 90 shares represent 95 CASH. Move the slider to compare first claims at different points in the release period. This example excludes outside contributions, the daily prize and network fees.

<div class="locker-example" hidden>
  <locker-claim>
    <label for="claim-time">Time since deposit <strong data-elapsed></strong></label>
    <input id="claim-time" type="range" min="0" max="30" step="1" value="15">
    <div class="locker-amounts">
      <div>Shares used <b data-used></b></div>
      <div>Shares left <b data-left></b></div>
      <div>Claim fee <b data-fee></b></div>
    </div>
    <div class="locker-net">To your wallet <output for="claim-time"></output></div>
  </locker-claim>
</div>

* **After 15 days**, 45 shares are worth 47.5 CASH. After a 2.375 CASH fee, your wallet receives **45.125 CASH**. Your remaining 45 shares now have 49.875 CASH behind them.
* **If you wait 30 days for your first claim**, all 90 shares are worth 95 CASH. After a 4.75 CASH fee, your wallet receives **90.25 CASH** and your position ends.

The 5% fee stays in the pool while any shares remain. When the very last shares in the Locker are redeemed, the final fee goes to the treasury. You can enter again with a new deposit.

To check your own position, `pendingShares` shows how many shares you can redeem now. `pendingRewards` shows how many tokens you would receive **after** the fee.

## The daily prize

The largest **single deposit before fees** wins each round. The contract compares individual deposits, even when they come from the same wallet. If two deposits tie, the first one recorded wins. Claiming and compounding don't enter the competition.

Suppose the CASH pot starts empty. Alice deposits 100 CASH, then Bob deposits 100 CASH and later adds 50 CASH. Alice wins the tie, even though Bob deposited more in total.

| Round calculation | CASH |
| --- | ---: |
| Total deposited | 250 |
| Prize pot from 1.5% of deposits | 3.75 |
| Alice’s prize, 90% of the pot | **3.375** |
| Carried into the next round | **0.375** |

**Collecting a prize.** Once the round ends, the winner can call `claimPrize()` on that Locker’s prize contract. It settles the round if needed and pays all prizes credited to that wallet. There’s no 5% claim fee on prizes, and collecting one leaves your share release schedule alone.

Anyone can also call `settle()` after the deadline. The next deposit settles an overdue round before adding its own prize contribution. Empty rounds keep the pot intact, so the game can continue after days of inactivity without a keeper.

## When can another player close my position?

Another player who holds shares in the same Locker can close your entire position when its gross value **exceeds four times the tracked cost of your remaining shares**. At exactly four times, there is no excess and no closeout. You cannot close your own position this way.

Your tracked cost starts with the 90% of your deposit used to buy shares. A claim reduces the tracked amounts in proportion to the shares redeemed. Compounding adds the available shares and their current value to a separate record used to calculate your average cost.

For example, if you deposit **100 RICH**, **90 RICH** buys shares. With no further deposits, claims or compounding, a **300% gain** on those 90 RICH adds 270 RICH to their value. That puts the closeout threshold at **360 RICH**. If another player closes your position above that threshold, you receive **342 RICH** after the 5% fee, a gain of **242 RICH** on your original deposit.

### A closeout example

Suppose you hold 10 shares with a tracked cost of 10 RICH. They’re now worth 45 RICH. Your closeout threshold is **40 RICH**. If another active player closes your position first, the Locker splits the payout as follows.

| Recipient | Before fees | 5% fee | Wallet receives |
| --- | ---: | ---: | ---: |
| You | 40 RICH | 2 RICH | **38 RICH** |
| Player who closes the position | 5 RICH | 0.25 RICH | **4.75 RICH** |

The closeout uses all your shares, including those still waiting for release. Your position ends. The four-times rule applies only to closeouts. If all 10 shares were available and you claimed first, your normal claim would pay **42.75 RICH** after the fee.

??? info "How would compounding change this example?"
    Assume all 10 shares are available and you compound before the closeout. The Locker adds 10 shares worth 45 RICH to the tracked record. It now tracks 20 shares at a combined cost of 55 RICH, or 2.75 RICH per share.

    You still own **10 redeemable shares**. Their tracked cost is now 27.5 RICH, so the new closeout threshold is **110 RICH**. Your available balance resets to zero. The order in which transactions execute matters, and compounding cannot guarantee you will avoid a closeout.

## Before you deposit

1. Check the [official contract directory](../information/contracts-and-official-links.md#captains-locker) for your Locker and its separate prize contract. Confirm the token, opening time and release period.
2. Review the share quote and set the minimum number of shares you will accept. If the pool changes and the deposit would buy fewer shares, the transaction reverts.
3. Approve the token amount for the **Locker** and use its deposit function. **Never transfer tokens directly** to either contract. A direct transfer creates no shares and an administrator cannot recover it.

The deployer schedules the opening once. After that, the game has no expiry date, and nobody can pause it, change its fees or withdraw the pool on behalf of players. Review the [protocol risks](../information/risks-and-security.md) before participating.
