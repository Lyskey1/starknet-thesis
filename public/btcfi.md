# BTCFi on Starknet: The Bitcoin Thesis

How Starknet makes Bitcoin productive: BTC staking with a fixed 25% reward share, strkBTC, and live figures for bridged, staked and shielded BTC.

- Page: https://starknetthesis.io/btcfi
- Last modified: 2026-09-02
- Author: Lyskey
- Disclosure: Website made for educational purposes only. This is not financial advice. Always DYOR. A personal project, not affiliated with or endorsed by StarkWare. All views expressed here are my own.
- Live numbers: Figures marked live are refreshed in the browser; the values here are the last ones committed to the site.
- Section anchors are written {#id}: append #id to the page URL to cite a section.

Bitcoin’s next chapter

## Bitcoin is the best asset to hold. It’s time to make it the best to use. {#bitcoin-is-the-best-asset-to}

More than $1.5T in capital sitting idle. Starknet is building the execution layer Bitcoin has always needed: private, scalable, and built to last. (source: https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_market_cap=true, checked 2026-08-23)

[See the DeFi stack](https://starknetthesis.io/btcfi#a-complete-defi-stack-built-for) [See what is live](https://starknetthesis.io/btcfi#native-btc-staking-a-first-for)

- 1,102.4 BTC on Starknet
- 686.8 BTC staked
- 102.6 strkBTC supply

Bitcoin settles. Starknet scales.

Problem

## Bitcoin’s unfinished mission {#bitcoins-unfinished-mission}

Bitcoin’s base layer was never built to be used at scale, only to be held. That is what leaves the hardest money ever made sitting idle.

### Not expressive {#not-expressive}

Bitcoin’s scripting layer was intentionally limited: no smart contracts, no lending markets, no automated strategies

everything advanced is built elsewhere

### Not quantum-resistant {#not-quantum-resistant}

Researchers at Google, IBM, and Microsoft warn the cryptographic risk could be relevant as early as 2029

the ultimate store of value cannot afford to wait

### Not private {#not-private}

public by default: every balance, counterparty and transaction is permanently traceable, and one address linked to an identity exposes the whole financial history

spending, payroll and DeFi positions cannot stay private

Satoshi noted in 2010 that ZK proofs could make Bitcoin "much better."

### Not scalable enough {#not-scalable-enough}

slow blocks, fee spikes, a handful of transactions per second

Bitcoin’s base layer was never designed for global financial activity at scale

What it costs

### The market risk if Bitcoin stays idle. {#the-market-risk-if-bitcoin-stays}

#### Centralized wrappers dominate {#centralized-wrappers-dominate}

WBTC and its alternatives control most Bitcoin in DeFi. These rely on custodians, legal agreements, and institutional trust, the exact model Bitcoin was built to replace.

#### Trust assumptions everywhere {#trust-assumptions-everywhere}

Bridges introduce layers of custodial risk. Without a trustless settlement path, "Bitcoin DeFi" remains a marketing claim built on the same fragile infrastructure as traditional finance.

#### Fragmented liquidity {#fragmented-liquidity}

Bitcoin’s capital is scattered across dozens of chains with no unified DeFi layer. This reduces efficiency, increases friction, and splits ecosystems that should compound on each other.

<1%

Less than 1% of all Bitcoin participates in DeFi. At today’s market cap, that is more than $1.5T in capital sitting idle. Bitcoin is the largest pool of capital in crypto, yet most of it remains financially inactive. Not because demand is missing. Because the infrastructure doesn’t exist yet. (source: https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_market_cap=true, checked 2026-08-23) (source: https://www.spark.money/research/btcfi-bitcoin-defi-landscape-2026, checked 2026-08-23)

## 02 · Why the moment is now {#why-the-moment-is-now}

Catalyst

**Tab: DEMAND**

Demand signal

### Bitcoin holders want more than HODLing {#bitcoin-holders-want-more-than-hodling}

The desire is real and growing: borrow against BTC, access stablecoins, earn yield, preserve privacy, get better UX, all without giving up custody, security, or the values that made Bitcoin worth holding in the first place.

**Tab: CAPITAL**

Technical unlock

### Institutional capital is arriving, and it wants to work {#institutional-capital-is-arriving-and-it}

With spot ETFs and corporate treasuries, Bitcoin has entered the balance sheets of the largest financial players in the world. This capital does not want to sit idle: it wants secure, non-custodial ways to earn, collateralize, and deploy BTC. The demand is institutional-grade. What’s missing is institutional-grade infrastructure.

**Tab: URGENCY**

Urgency

### Quantum risk is pricing in now {#quantum-risk-is-pricing-in-now}

Capriole estimates that Bitcoin may already be trading with a 20% quantum discount factor for 2026. This is alarming for a specific reason: Bitcoin is notoriously slow to upgrade, often taking years to reach consensus on any change, while governments, Big Tech, and researchers have converged on the same window, with quantum risk becoming relevant as early as 2029. The clock is already running, and Bitcoin has the least room to wait.

**Tab: WINDOW**

Strategic window

### The technology to fix Bitcoin is finally ready {#the-technology-to-fix-bitcoin-is}

What was research a decade ago is now production-grade. STARK proofs are battle-tested, account abstraction is live, and protocol-level privacy has reached production. After more than ten years of building the exact stack Bitcoin needs, the pieces finally exist at the same time. This is the moment where solving Bitcoin’s limitations moves from theory to execution.

The deeper risk

The deeper risk is that Satoshi’s original vision never gets fulfilled. Bitcoin was never meant to be only digital gold.

If Bitcoin’s execution layer stays unsolved or gets captured by opaque intermediaries, the asset survives, but its founding promise to billions of people quietly dies.

## 03 · Bitcoin settles, Starknet adds the rest: DeFi, privacy, and quantum security. {#bitcoin-settles-starknet-adds-the-rest}

How Starknet fixes it

Bitcoin’s base layer is capped at around 7 transactions per second, by design, and that’s a feature, not a bug: it keeps Bitcoin decentralized and secure as the settlement layer. But it means Bitcoin can’t be the execution layer. Its fees are also unpredictable, spiking as high as ~$128 during the April 2024 halving. Starknet absorbs the execution: throughput climbing toward 10,000+ TPS, with fees around $0.01 and more headroom as the stack matures.

**Table: Bitcoin and Starknet, throughput and cost per transfer over time**

| Date | Starknet throughput, TPS | Bitcoin base layer, TPS | Bitcoin cost per transfer | Starknet cost per transfer | Status |
| --- | --- | --- | --- | --- | --- |
| September 2022 | 1 | about 7 | about $1 to $3 | $0.24 | realized |
| March 2023 | 5 | about 7 | about $1 to $5 | $0.22 | realized |
| December 2023 | 18 | about 7 | about $2 to $15 | $0.05 | realized |
| April 2024 (halving) | 70 | about 7 | spiked to about $128 average | $0.02 | realized |
| 2025 | 85 | about 7 | volatile, about $1 to $22 | under $0.01 | realized |
| Today (August 2026) | about 1,000 — about 140 times Bitcoin’s ceiling | about 7 | volatile, unpredictable | under $0.01 | realized |
| Late 2026 | about 4,000 | about 7 | volatile, can spike far higher | under $0.01 | projection |
| 2027 and beyond | 10,000 and above | about 7 | volatile, can spike far higher | under $0.01 | projection |

strkBTC · privacy

### Public by default. Private by choice. {#public-by-default-private-by-choice}

strkBTC is the first Bitcoin-backed asset with optional privacy, built on STRK20s, Starknet’s protocol-level privacy primitive. With strkBTC you choose your mode: public by default, or private, where the full Starknet DeFi stack stays reachable, lend, borrow, trade and stake, without broadcasting your positions, balances and strategies to the entire world.

Public strkBTC

Behaves like a standard ERC-20. Fully composable across all of Starknet DeFi: swaps, lending, LPing, staking, and everything built next.

Shielded strkBTC

Balances and transfers are hidden from public view, with DeFi still accessible from inside the shielded state. Users prove validity without revealing sensitive financial information. Powered by STARK proofs.

strkBTC · quantum

### Quantum-secure before Q-day. {#quantum-secure-before-q-day}

QSB

Quantum-Safe Bitcoin, the design proposed by StarkWare CPO Avihu Levy: a concrete way to make Bitcoin post-quantum secure without a soft fork. [The QSB proposal](https://x.com/avihu28/status/2042287457530478720)

First quantum-safe Bitcoin transaction

StarkWare executed the first quantum-safe transaction on Bitcoin mainnet, proving a post-quantum path for Bitcoin itself. [The transaction](https://x.com/StarkWareLtd/status/2092742830170968205)

Roadmap

Starknet has [published a roadmap](https://x.com/StarkWareLtd/status/2071935303963861074) to end-to-end quantum security, covering the protocol surfaces that still need to migrate. Account Abstraction is making migration as smooth as one click: a user can move to a post-quantum secure signature in one transaction rather than waiting for a protocol hard fork.

Track record

### Built by an OG team. A decade of scaling breakthroughs. {#built-by-an-og-team-a}

For more than a decade, again and again, what StarkWare shipped became the standard the rest of the industry later adopted, from the first production STARK prover to protocol-level privacy. Ten years of cryptographic firsts, now converging on Bitcoin.

- 2018: STARK. StarkWare introduced STARK-based proving systems into production-grade blockchain infrastructure. STARKs are uniquely suited to combine privacy, scalability and post-quantum security in one system.
- 2019: Production-grade prover. Launched production-grade proving infrastructure, proving that validity proofs could move beyond research papers and become real infrastructure for applications.
- 2019: Validium. Brought Validium-based scaling to production: off-chain data availability secured by on-chain validity proofs, for higher throughput at lower cost.
- 2020: L2 rollup StarkEx. StarkEx became the first L2 validity system used in production, powering high-throughput applications like dYdX, ImmutableX and Sorare.
- 2020: Proof aggregation SHARP. SHARP, StarkWare’s proof aggregation system, let many applications and transactions share proving infrastructure efficiently.
- 2021: General-purpose ZK rollup Starknet. Starknet launched as a permissionless, general-purpose ZK rollup, where developers can build any application using Cairo.
- 2022: Recursive proving & L3s. Recursive proving and L3 architectures opened the door to proof aggregation, application-specific scaling and more modular execution models.
- 2024: Circle STARK & Stwo. The next-generation prover Stwo uses a field much friendlier to Bitcoin Script constraints, making STARK verification on Bitcoin realistic. A key step toward settling on Bitcoin.
- 2024: L2 staking. Advanced L2 staking and decentralized infrastructure, moving Starknet toward deeper decentralization.
- 2025: Dual-token consensus (STRK & BTC). Introduced a dual-token consensus mechanism where STRK and BTC secure the network together, bringing Bitcoin into Starknet’s security model.
- 2025: Decentralized sequencer architecture. Decentralized sequencer architecture and the transition toward full decentralization of the network.
- 2026: STRK20. Protocol-level privacy for ERC-20 assets, with strkBTC as the first major expression of the privacy roadmap. Bitcoin, made private and programmable.

The bridge roadmap

### BTCFi-ready today. Fully trustless tomorrow. {#btcfi-ready-today-fully-trustless-tomorrow}

Bitcoiners can already use the full DeFi stack on Starknet through a transparent, community-vetted federation. From there, every phase strips away trust assumptions, all the way to a fully trustless bridge once Bitcoin can verify STARK proofs natively.

Phase 1 — Now

Federation

strkBTC backed by a transparent federation: Near Intents, Xverse, Luganodes, Twinstakes, UTXO. Trust assumptions are explicit and public. (source: https://x.com/Starknet/status/2052321138852704283, checked 2026-09-12)

Live

Phase 2 — Next

BitVM

Trust-minimized verification without fraud proofs. Only one honest party needed. Working with Alpen Labs on a BitVM-based bridge for Starknet. (source: https://x.com/Starknet/status/1978445862171726204, checked 2026-09-12)

In progress

Phase 3 — Research

ColliderVM

Bitcoin-native stateful computation without fraud proofs. Same trust model as BitVM2 but capital-efficient: operators reimbursed immediately.

Research

Endgame

OP_CAT

The endgame. If activated, Bitcoin could verify STARK proofs natively, enabling a fully trustless bridge. And this isn’t theory: a Circle-STARK verifier was [demonstrated on an OP_CAT-enabled Bitcoin signet in July 2024](https://starkware.co/blog/general-computation-on-bitcoin/) by Weikeng Chen and Pingzhou Yuan’s Bitcoin Wildlife Sanctuary project, with StarkWare collaborating, and the [implementation is still actively developed](https://github.com/Bitcoin-Wildlife-Sanctuary/bitcoin-circle-stark).

Endgame

The BTCFi ecosystem

### A complete DeFi stack. Built for Bitcoin. {#a-complete-defi-stack-built-for}

Onboard from Bitcoin, Lightning or any EVM chain, then put BTC to work across a Bitcoin-focused DeFi stack: staking, lending, trading, liquidity, perps, yield.

19 protocols 3 categories

#### All wallets, bridges and protocols {#btcfiEcoTitle}

Wallets

Wallet

[Bramble](https://x.com/Bramble_fi/status/2112559547370123549)

Wallet

[Xverse](https://x.com/xverse)

Wallet

[Ready](https://x.com/ready_co)

Wallet

[Braavos](https://x.com/myBraavos)

Bridges

Bridge

[StarkGate](https://x.com/StarkWareLtd)

Bridge

[Atomiq Labs](https://x.com/atomiqlabs)

Bridge

[Layerswap](https://x.com/layerswap)

Bridge

[Near Intents](https://x.com/near_intents)

Bridge

[Rhino.fi](https://x.com/rhinofi)

Bridge

[RocketX](https://x.com/RocketXexchange)

Bridge

[Stargate Finance](https://x.com/StargateFinance)

Bridge

[LayerZero](https://x.com/LayerZero_Core)

Bridge

[Hyperlane](https://x.com/hyperlane)

Bridge

[Garden](https://x.com/gardenfi)

Bridge

[ShapeShift](https://x.com/ShapeShift/status/2111155216368148847)

DeFi protocols

DeFi protocol

[BTCFi Portal](https://strkbtc.starknet.io/)

Every BTC yield opportunity on Starknet in one place: staking, liquidity, lending and borrowing rates across Endur, Ekubo and Vesu, updated daily.

Yield Portal

DeFi protocol

[avnu](https://x.com/avnu_fi)

Best trading execution across Starknet. Private fee payments via Paymaster for strkBTC swaps.

Swap DCA

DeFi protocol

[Ekubo](https://x.com/EkuboProtocol)

Most capital-efficient AMM on the market.

Swap Liquidity provision

DeFi protocol

[Vesu](https://x.com/vesuxyz)

Lend BTC, borrow stablecoins, one-click loop strategies.

Lending Borrowing

DeFi protocol

[Endur Finance](https://x.com/endurfi)

Liquid BTC staking. Earn staking yield while staying liquid for DeFi.

Stake Liquid stake

DeFi protocol

[Troves](https://x.com/trovesfi)

Advanced one-click DeFi strategies for Bitcoiners.

Yield farming

DeFi protocol

[Forge Yields](https://x.com/ForgeYields)

Cross-chain yield strategies from Starknet, powered by Hyperlane.

Yield farming

DeFi protocol

[Opus](https://x.com/OpusMoney)

Borrow the CASH stablecoin against BTC collateral.

Borrowing Stablecoin

DeFi protocol

[Sats Terminal](https://x.com/SatsTerminal/status/2108228673002524678)

Self-custodial app to buy BTC, borrow against it and earn on stablecoins.

Borrowing Yield

### Native BTC staking, a Bitcoin first {#native-btc-staking-a-first-for}

Since late 2025, Bitcoin can be [staked natively on Starknet](https://dashboard.endur.fi/stake) to help secure the network and earn rewards. Starknet is the first rollup to tether its security directly to Bitcoin: BTC and STRK stake together, at a protocol-fixed 25% and 75% of total staking power. (source: https://www.starknet.io/blog/starknet-2025-year-in-review/, checked 2026-08-23)

Because rewards come from protocol economics, this yield is sustainable and tied directly to STRK’s economy: as more STRK is staked, and as STRK appreciates, BTC staking rewards grow with it.

Reward share, fixed by protocol

25% BTC Consensus weight, monetary security

75% STRK Network economics, reward engine

[Stake on Starknet](https://dashboard.endur.fi/stake)

One security budget, staked together

Live on-chain

### Bitcoin on Starknet, by the numbers. {#bitcoin-on-starknet-by-the-numbers}

BTC already at work on Starknet today. These figures are live and growing.

1,102.4 · BTC on Starknet network · ≈ $69.9M (link: https://www.bitcoinlayers.org/layers/starknet)

686.8 · BTC staked · ≈ $43.6M (link: https://dashboard.endur.fi/)

102.6 · strkBTC supply · ≈ $6.5M (link: https://voyager.online/contract/0x0787150e306e6eae6e3f79dea881770e8bbff2c1b8eb490f969669ee945b3135)

Encrypted strkBTC · Data unavailable (link: https://starkscan.co/privacy-pool)

**Latest Bitcoin × Starknet news**

- October 16, 2026: [Launch of Starknet's VIP Program, Offering Exclusive Benefits to the Largest STRK and strkBTC Holders](https://x.com/StarknetFndn/status/2111095078345396707)
- October 13, 2026: [Starknet's BTCFi Portal Launch, Bringing All BTCFi Opportunities on Starknet into One Place](https://x.com/Starknet/status/2110038309460472250?s=20)
- October 8, 2026: [Integration of Vesu’s Bitcoin Vault into Sats Terminal](https://x.com/SatsTerminal/status/2108228673002524678)
- May 7, 2026: [The members of the federation behind strkBTC have been announced](https://x.com/Starknet/status/2052321138852704283)
- May 2026: [strkBTC launch: the first Bitcoin-backed asset with built-in privacy](https://x.com/Starknet/status/2054170013783994832)
- February 2026: [How Starknet plans to bring privacy to Bitcoin with strkBTC](https://x.com/Starknet/status/2027005853488832975)
- February 2026: [Starkzap launch: a TypeScript SDK allowing anyone to integrate Bitcoin use cases into their apps in minutes](https://x.com/Starknet/status/2026296109191086190)
- February 2026: [EVM wallets can now access some of the best BTCFi yield opportunities on Starknet](https://x.com/Starknet/status/2021222147624980774)
- November 2025: [Launch of a dedicated BTCFi website, bringing Starknet's entire Bitcoin offering into one place](https://x.com/Starknet/status/1994028599322574992)
- October 2025: [Launch of the Starknet Earn Portal: one-click access to some of the best BTCFi yield strategies from other chains](https://x.com/Starknet/status/1980620222588408221)
- October 2025: [Partnership between Alpen Labs and StarkWare to build a BitVM-based bridge for Starknet](https://x.com/Starknet/status/1978445862171726204)
- September 2025: [Launch of Bitcoin staking: the first time Bitcoiners can natively stake their BTC to help secure another network](https://x.com/Starknet/status/1973055375298408500)
- September 2025: [BTCFi launch: the biggest DeFi campaign ever launched on Starknet, fully built around Bitcoin](https://x.com/Starknet/status/1972894325596922347)
- July 2025: [Bitcoin's leading wallet announced its Starknet integration](https://x.com/Starknet/status/1940041793506025974)
- May 2025: [Asset Runes launch: an innovative feature allowing Bitcoiners to access ERC-20 assets without leaving the Bitcoin network](https://x.com/Starknet/status/1927439802175037460)
- April 2025: [Introduction of ColliderVM: a breakthrough enabling stateful computation on Bitcoin without fraud proofs](https://x.com/StarkWareLtd/status/1910317337301152034)
- March 2025: [First announcement of a concrete user-centric plan around Bitcoin](https://x.com/Starknet/status/1899460308814716946)
- July 2024: [Release of the OP_CAT research fund](https://x.com/StarkWareLtd/status/1814257739159498792)
- July 2024: [First-ever ZK proof verified on Bitcoin Signet](https://x.com/StarkWareLtd/status/1813619696538939455)
- June 2024: [StarkWare announcing its plan to expand Starknet to Bitcoin](https://x.com/StarkWareLtd/status/1797985467666940265)
- 2013: [Eli Ben-Sasson, co-founder of StarkWare, presenting ZK as a solution for scaling Bitcoin](https://x.com/StarkWareLtd/status/1823680832311271897)

---

Source page: https://starknetthesis.io/btcfi · Index for agents: https://starknetthesis.io/llms.txt · Site as JSON: https://starknetthesis.io/thesis.json
