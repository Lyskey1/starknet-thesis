# STRK Tokenomics and Staking Dashboard: Live Data

Live STRK dashboard: price, market cap, staking (STRK and BTC), TVL, users, revenue and STRK20 privacy metrics: with tokenomics, unlocks and history.

- Page: https://starknetthesis.io/strk
- Last modified: 2026-12-04
- Author: Lyskey
- Disclosure: Website made for educational purposes only. This is not financial advice. Always DYOR. A personal project, not affiliated with or endorsed by StarkWare. All views expressed here are my own.
- Live numbers: Figures marked live are refreshed in the browser; the values here are the last ones committed to the site.
- Section anchors are written {#id}: append #id to the page URL to cite a section.

One token. Three engines.

## The thesis, in a single asset. {#the-thesis-in-a-single-asset}

Privacy, quantum resistance, and Bitcoin all run on Starknet. STRK is the asset that secures the network and captures the demand the thesis creates.

- 67.5% % circulating supply
- 21.2% % circulating supply staked
- $1.6M Chain revenue (annualized)

STRK is where that demand lands

## 01 · What STRK is {#what-strk-is}

STRK is the native asset powering Starknet. It pays for execution (both gas and privacy fees), secures the network through staking, governs the protocol, and serves as the base collateral across its DeFi. Every part of the thesis playing out, more private flows, a quantum-safe chain, more Bitcoin, routes that activity back to one token.

## 02 · The utilities {#the-utilities}

**Tab: Fees Gas + privacy 01**

Execution

### Fees {#fees}

Every transaction on Starknet is paid in STRK. Beyond standard gas, each private transaction also carries a protocol privacy fee: a target of about $0.12 per action, settled in STRK, with the STRK amount adjusted by the protocol as the price moves.

Standard transaction ~$0.01

Private transaction

Gas ~$0.01 Privacy fee · paid in STRK ~$0.12

**Tab: Staking Secures the network 02**

Security

### Staking {#staking-2}

Staking STRK is the core of Starknet’s decentralization, carrying 75% of all staking power. Bitcoin staking was added on top to tie STRK and BTC value in a flywheel: BTC stakers take a fixed 25% share of staking rewards, so the more STRK is staked, the higher their rewards and APR, pulling even more Bitcoin into consensus. All of it runs on less than 1% annual STRK inflation.

Staking power

STRK 75% BTC 25%

Circulating supply staked

21.2% · Of circulating STRK supply staked (link: https://dashboard.endur.fi/)

1.43B STRK · STRK staked (link: https://dashboard.endur.fi/)

75 / 25

STRK / BTC power

[Stake STRK on Endur (opens in a new tab)](https://dashboard.endur.fi/stake)

**Tab: Governance Protocol control 03**

Control

### Governance {#governance}

Governance is powered by STRK, and only staked or delegated STRK carries a vote. Stakers and delegators set the direction of the protocol, from upgrades to economic parameters and everything in between. It is already live, with 10 votes held to date.

On-chain votes

10

Votes to date

**Tab: DeFi collateral Base layer 04**

Capital

### DeFi collateral {#defi-collateral}

Across Starknet DeFi, STRK is a core collateral asset. From lending and trading to leverage, liquid staking, and stablecoins, the native token plugs into every major venue, put to work instead of sitting idle.

Used across

[Lending](https://vesu.xyz/lite/markets) [LP](https://ekubo.org/positions?chainId=23448594291968334) [Leverage yield](https://www.troves.fi/) [Liquid stake](https://app.endur.fi/strk) [Mint stablecoin](https://www.opus.money/)

STRK · base collateral

What comes next Proposed

### STRK, the native asset of Starknet L1. {#strk-on-starknet-l1}

On December 3, 2026, Eli Ben-Sasson published the vision for Starknet L1: a lean, quantum-resistant base layer that only holds and moves assets, with today’s Starknet settling to it as an L2. This is the role it gives STRK.

- Native asset: STRK will be the base layer’s native token and its first supported asset.
- Source of truth: Once mainnet launches, Starknet L1 becomes the source of truth for STRK.
- Security: New STRK issuance secures the base layer and the L2s on top of it.
- Capped supply: The issuance rate decreases over time, with total supply converging to a hard cap. The paper gives no figure yet.
- Timeline: Testnet in 45 days, mainnet targeted for Q1 2027.

These are proposed designs and targets. They may change, and they remain subject to further development, audits and governance votes. The supply rules are due in the technical documents of the coming weeks.

[Eli Ben-Sasson, “Starknet L1: Post-Quantum Money”, 3 Dec 2026](https://x.com/EliBenSasson/status/2128529650976473282) · read 2026-12-04 · [The quantum case](https://starknetthesis.io/quantum)

## 03 · The convergence {#the-convergence}

### One chain at the intersection {#one-chain-at-the-intersection}

Each narrative is a multi-billion-dollar market on its own. Starknet is the only chain that sits in all three at once, and STRK is the claim on that intersection.

[Privacy $10.43B](https://www.coingecko.com/en/categories/privacy-infrastructure) [Quantum-resistant $10.11B](https://www.coingecko.com/en/categories/quantum-resistant) [BTCFi $618.9M](https://www.coingecko.com/en/categories/bitcoin-layer-2) [Starknet (STRK) $190.9M](https://www.coingecko.com/en/coins/starknet)

## 04 · The numbers {#the-numbers}

**The dashboard’s metrics (live in the browser; seeded values as committed)**

| Metric | Seeded value | Source |
| --- | --- | --- |
| STRK price | $0.0283 | see the page |
| Market cap | $191.0M | see the page |
| STRK staked | 1.43B STRK | [onchain (staking contract)](https://dashboard.endur.fi/) |
| BTC staked | 708.36 BTC | [onchain (staking contract)](https://dashboard.endur.fi/) |
| Total value staked | $86.0M | [onchain × Binance monthly prices](https://dashboard.endur.fi/) |
| % of STRK circulating supply staked | 21.2% | [onchain ÷ CoinGecko supply](https://dashboard.endur.fi/) |
| Daily users | 13,221 | [growthepie](https://www.growthepie.com/chains/starknet) |
| Weekly users | 43,443 | [growthepie](https://www.growthepie.com/chains/starknet) |
| Account contracts | 6,981,372 | [Voyager](https://voyager.online/analytics?page=accounts) |
| Total TX | 307,714,287 | [L2Beat](https://l2beat.com/scaling/projects/starknet) |
| Total blocks | 13,093,652 | [onchain (block numbers)](https://voyager.online/blocks) |
| TPS (avg) | 0.74 | [L2Beat](https://l2beat.com/scaling/projects/starknet) |
| Block time | 1.69 s | [onchain (block timestamps)](https://tokenterminal.com/explorer/projects/starknet?metric1=block-time) |
| StarkZap downloads | 7,356 | [npm registry](https://welttowelt.github.io/starkzap-stats/) |
| TVL | $173.1M | [DefiLlama](https://defillama.com/chain/starknet) |
| TVS | $388.9M | [L2Beat](https://l2beat.com/scaling/projects/starknet) |
| Stablecoins | $165.0M | [DefiLlama](https://defillama.com/stablecoins/Starknet) |
| Total netflow (30D) | −$25.5M | [L2Beat](https://l2beat.com/scaling/projects/starknet) |
| App revenue | $2.1M | [growthepie](https://www.growthepie.com) |
| Chain revenue | $120.7K | [DefiLlama](https://defillama.com/chain/starknet) |
| TVL in STRK20 pool | live only (no committed value) | see the page |
| Revenue from STRK20 | $4.2K | [STRK20 dashboard](https://strk20.starknet.io/dashboard) |
| Private TX (total) | 31,682 | see the page |
| Private TX (weekly) | 761 | see the page |
| DeFi volume privately routed | $339.5K | see the page |
| STRK20 pool users | 2,347 | [onchain (Deposit events)](https://voyager.online/contract/0x040337b1af3c663e86e333bab5a4b28da8d4652a15a69beee2b677776ffe812a) |

**Tokenomics**

Supply

Circulating supply

6.75B of 10B STRK

67.5% of the 10B max supply is on the market [CoinGecko](https://www.coingecko.com/en/coins/starknet)

Estimated supply in circulation

% of STRK on the market over time

Unlock schedule

Tokens entering circulation, next 12 months (modeled)

Distribution

Planned distribution of STRK

- StarkWare: 10.76%
- Investors: 18.17% (contractual vesting)
- Early Contributors: 20.04% (contractual vesting)
- Foundation Treasury: 8.10%
- Strategic Reserves: 10.00%
- Donations: 2.00%
- Grants: 12.93%
- Rebates: 9.00%
- Provisions: 9.00%

Total supply

10B

Investors and Early Contributors vest until March 15, 2027. The rest is released into circulation as the Starknet Foundation allocates it. Hover a category for its unlock detail.

Proposed, December 2026: on [Starknet L1](https://starknetthesis.io/strk#strk-on-starknet-l1), STRK issuance would decrease over time and total supply would converge to a hard cap. The supply rules are not published yet.

Static protocol data: the official allocation from the [Starknet documentation](https://docs.starknet.io/learn/protocol/strk).

**Market**

STRK price

$0.0283

Market cap

$191.0M

FDV

$283.0M

MCAP / FDV 67.5%

Circulating staked

21.2%

Unlocked supply

67.5%

UNLOCKED LOCKED 32.5%

**Staking**

STRK staked

1.43B STRK

≈ $40.5M

% circulating staked

21.2%

Staked ÷ circulating · computed

BTC staked

708 BTC

≈ $45.5M

Total value staked

$86.0M

STRK + BTC at spot · computed

**Usage**

Daily users

13.2K

Active addresses / day

Weekly users

43.4K

Active addresses / 7d

Account contracts

6,981,372

Deployed, all time · Aug 10, 2026

Total TX

307.7M

Since genesis

Total blocks

13.1M

Since genesis, Nov 2021

TPS (avg)

0.7 TPS

Last full day

Block time

1.7 s

Avg over last 1,000 blocks

StarkZap downloads

7.4K

all-time · live

**Apps**

Active users by app

Who the network’s users are using

| # | App | Category | Active users | TX | TX / user |
| --- | --- | --- | --- | --- | --- |
| 1 | Ekubo | DEX | 476 | 49,056 | 103.1 |
| 2 | Avnu | DEX | 172 | 597 | 3.5 |
| 3 | EndurFi | DeFi | 76 | 210 | 2.8 |
| 4 | LayerSwap | Bridge | 45 | 30 | 0.7 |
| 5 | Cage Calls | Gaming | 19 | 652 | 34.3 |
| 6 | Influence | Gaming | 16 | 755 | 47.2 |
| 7 | 10kswap | DEX | 16 | 17 | 1.1 |
| 8 | JediSwap | DEX | 15 | 31 | 2.1 |
| 9 | Troves | DeFi | 5 | 19 | 3.8 |
| 10 | Bitget | CEX | 3 | 16 | 5.3 |
| 11 | StarkGate | Bridge | 3 | 5 | 1.7 |
| 12 | Bybit | CEX | 1 | 35 | 35.0 |

24h window, seed read 2026-12-03 (source: https://aegis-starknet-dashboard.vercel.app/leaderboard/dau-leaderboard)

24h window [Data: Prism by Aegis](https://aegis-starknet-dashboard.vercel.app/leaderboard/dau-leaderboard)

**DeFi**

TVL

$173.1M

DeFi TVL

TVS

$388.9M

Total value secured

Stablecoins

$165.0M

On-chain stablecoin cap

Total netflow (30D)

-$25.5M

TVS 30d change, incl. price moves

App revenue (30D)

$2.1M

Apps on Starknet

Chain revenue (30D)

$120.7K

Sequencer revenue

**Privacy · STRK20**

TVL in STRK20 pool

Data unavailable

Revenue from STRK20 (30D)

$342

Measured protocol fees · STRK20 dashboard

Private TX (total)

31,682

All time · since Apr 2026

Private TX (weekly)

761

Last 7 complete days

STRK20 pool users

2,347

Unique depositors, all time

DeFi volume privately routed (30D)

$147.1K

USD by protocol · STRK20 dashboard

## 05 · Where to get STRK {#where-to-get-strk}

**On Starknet 2**

[avnu DEX aggregator](https://app.avnu.fi) [Ekubo DEX](https://app.ekubo.org)

**Wallets 3**

[Ready Starknet](https://www.ready.co) [Xverse Bitcoin + STARKNET](https://www.xverse.app) [Braavos Starknet](https://braavos.app)

**On Solana 3**

[Meteora DEX](https://www.meteora.ag) [Phantom Wallet](https://phantom.app) [Backpack Wallet](https://backpack.exchange)

**Centralized exchanges 11**

- [Binance](https://www.binance.com/en/trade/STRK_USDT)
- [Coinbase](https://www.coinbase.com/price/starknet)
- [OKX](https://www.okx.com)
- [Bybit](https://www.bybit.com)
- [Kraken](https://www.kraken.com)
- [KuCoin](https://www.kucoin.com)
- [Gate](https://www.gate.io)
- [MEXC](https://www.mexc.com)
- [Bitget](https://www.bitget.com)
- [Bithumb](https://www.bithumb.com)
- [Backpack](https://backpack.exchange)

### Where to buy it at the best price right now {#where-it-is-cheapest-right-now}

All-in price per STRK for a $100 market buy, fees and gas included.

Simulated market buy, taker fees and estimated gas included, withdrawal and bridging costs excluded. Quotes are indicative and move before you trade. Jupiter and ParaSwap deliver STRK on Solana and Ethereum, not on Starknet.

[Data: CompareSTRK by avnu.](https://www.comparestrk.com/) [How it works](https://www.comparestrk.com/how-it-works)

The whole bet, one ticker

## STRK is a bet on privacy, quantum resistance & BTCFi. {#strk-is-a-bet-on-privacy}

Read the three pillars it’s built on.

[Privacy](https://starknetthesis.io/privacy) [Quantum](https://starknetthesis.io/quantum) [BTCFi](https://starknetthesis.io/btcfi)

---

Source page: https://starknetthesis.io/strk · Index for agents: https://starknetthesis.io/llms.txt · Site as JSON: https://starknetthesis.io/thesis.json
