/* ==========================================================================
   COURSE DATA - edit this file only to run the course each year.
   --------------------------------------------------------------------------
   startDate     : when Day 1 unlocks. Day N unlocks (N-1) days later, same time.
   Preview       : on your own copy, set startDate to an earlier date. Do not publish that.
   Resource kinds: "read" | "video" | "notebook" | "form" | "quiz"
   optional: true on a topic marks it "Optional" and leaves it out of the counts on the day card.
   A link set to "" shows as "drops soon" instead of a broken link.
   ========================================================================== */

window.COURSE = {
  startDate: "2026-12-23T09:00:00+05:30",   // Day 1 opens Wed 23 Dec 2026, 9:00 AM IST
  releaseLabel: "9:00 AM IST",               // shown in the hero; keep in sync with startDate time
  whatsapp: "https://chat.whatsapp.com/B7kvc9387tGFVU1C4pm2ri",
  registration: "",                          // TODO: registration form (leave "" to hide the button)

  weeks: [
    { id: 1, label: "Week 01", title: "Foundations", blurb: "Derivatives, contracts, payoffs and the first pricing models." },
    { id: 2, label: "Week 02", title: "Greeks & Strategies", blurb: "How option prices move, and how traders combine them." }
  ],

  days: [
    {
      day: 1, week: 1, title: "Introduction to derivatives",
      tasks: [
        { title: "What are Derivatives?", links: [
          { kind: "read",  label: "Derivatives 101 - Investopedia", url: "https://www.investopedia.com/articles/optioninvestor/10/derivatives-101.asp" },
          { kind: "video", label: "Derivatives explained", url: "https://www.youtube.com/watch?v=Wjlw7ZpZVK4" } ] },
        { title: "Mechanics of Forwards and Futures", links: [
          { kind: "read",  label: "Background - Forwards Market (Varsity)", url: "https://zerodha.com/varsity/chapter/background-forwards-market/" },
          { kind: "read",  label: "Introducing the Futures Contract (Varsity)", url: "https://zerodha.com/varsity/chapter/introducing-futures-contract/" },
          { kind: "video", label: "Forward contract introduction", url: "https://www.youtube.com/watch?v=H9UEZdAnnt8" },
          { kind: "video", label: "Futures introduction", url: "https://www.youtube.com/watch?v=3g6P0lRXotI" } ] },
        { title: "A brief introduction to Swaps", links: [
          { kind: "read",  label: "An introduction to swaps - Investopedia", url: "https://www.investopedia.com/articles/optioninvestor/07/swaps.asp" },
          { kind: "video", label: "Swaps explained", url: "https://www.youtube.com/watch?v=PLjyj1FJqig" } ] }
      ]
    },
    {
      day: 2, week: 1, title: "Options and key terms",
      tasks: [
        { title: "Options and key terminologies", links: [
          { kind: "read",  label: "What is options trading - Investopedia", url: "https://www.investopedia.com/options-basics-tutorial-4583012" },
          { kind: "video", label: "Options basics", url: "https://www.youtube.com/watch?v=M86YwBWxygI" },
          { kind: "read",  label: "Basic option jargons (Varsity)", url: "https://zerodha.com/varsity/chapter/basic-option-jargons/" } ] },
        { title: "Types of options", links: [
          { kind: "read",  label: "Calls and puts - CFI", url: "https://corporatefinanceinstitute.com/resources/derivatives/options-calls-and-puts/" },
          { kind: "video", label: "Types of options", url: "https://www.youtube.com/watch?v=VJgHkAqohbU" } ] },
        { title: "Mark-to-market payments", links: [
          { kind: "read",  label: "Mark-to-market - Investopedia", url: "https://www.investopedia.com/terms/m/mark-to-market-losses.asp" },
          { kind: "video", label: "Mark-to-market explained", url: "https://www.youtube.com/watch?v=eJlIdfSUYtU" } ] }
      ]
    },
    {
      day: 3, week: 1, title: "Calls, puts and payoffs",
      tasks: [
        { title: "Call options and put options", links: [
          { kind: "video", label: "Call options", url: "https://www.youtube.com/watch?v=kC28MuQPyu8" },
          { kind: "video", label: "Put options", url: "https://www.youtube.com/watch?v=tlcCPX4t9y0" },
          { kind: "read",  label: "Summarizing call & put options (Varsity)", url: "https://zerodha.com/varsity/chapter/summarizing-call-put-options/" } ] },
        { title: "Option payoffs", links: [
          { kind: "video", label: "Payoff diagrams, part 1", url: "https://www.youtube.com/watch?v=MZQxeQYQCUg" },
          { kind: "video", label: "Payoff diagrams, part 2", url: "https://www.youtube.com/watch?v=VST_U297pH0" } ] },
        { title: "Moneyness of options", links: [
          { kind: "read",  label: "Moneyness of an option contract (Varsity)", url: "https://zerodha.com/varsity/chapter/moneyness-of-an-option-contract/" },
          { kind: "video", label: "ITM, ATM, OTM", url: "https://www.youtube.com/watch?v=JCgCt7YZois" } ] }
      ]
    },
    {
      day: 4, week: 1, title: "American options, exotic options, put-call parity",
      tasks: [
        { title: "Introduction to American options", links: [
          { kind: "read",  label: "American vs European options - Investopedia", url: "https://www.investopedia.com/articles/optioninvestor/08/american-european-options.asp" },
          { kind: "video", label: "American options", url: "https://www.youtube.com/watch?v=nnl3x1wo25g" } ] },
        { title: "Exotic options", links: [
          { kind: "read",  label: "Exotic options - Investopedia", url: "https://www.investopedia.com/terms/e/exoticoption.asp" } ] },
        { title: "Put-call parity", links: [
          { kind: "read",  label: "Put-call parity - CME Group", url: "https://www.cmegroup.com/education/courses/introduction-to-options/put-call-parity.html" },
          { kind: "read",  label: "Put-call parity - Investopedia", url: "https://www.investopedia.com/terms/p/putcallparity.asp" },
          { kind: "video", label: "Put-call parity explained", url: "https://www.youtube.com/watch?v=SbkvkU7-dEA" } ] }
      ]
    },
    {
      day: 5, week: 1, title: "Option pricing and the binomial model",
      tasks: [
        { title: "Option pricing models", links: [
          { kind: "read",  label: "Option pricing theory - Investopedia", url: "https://www.investopedia.com/terms/o/optionpricingtheory.asp" } ] },
        { title: "Binomial option pricing model", links: [
          { kind: "read",  label: "Binomial option pricing - Investopedia", url: "https://www.investopedia.com/terms/b/binomialoptionpricing.asp" },
          { kind: "read",  label: "Understanding the binomial model - Magnimetrics", url: "https://magnimetrics.com/understanding-the-binomial-option-pricing-model/" },
          { kind: "video", label: "Binomial model walkthrough", url: "https://www.youtube.com/watch?v=7hL_4J5VjRw" } ] }
      ]
    },
    {
      day: 6, week: 1, title: "The Black-Scholes-Merton model",
      tasks: [
        { title: "The Black-Scholes-Merton model", links: [
          { kind: "read",  label: "Black-Scholes model - Investopedia", url: "https://www.investopedia.com/terms/b/blackscholes.asp" },
          { kind: "video", label: "Black-Scholes explained", url: "https://www.youtube.com/watch?v=pr-u4LCFYEY" } ] },
        { title: "Summary of option pricing", links: [
          { kind: "read",  label: "Option pricing models - CFI", url: "https://corporatefinanceinstitute.com/resources/derivatives/option-pricing-models/" } ] },
        { title: "More on the Black-Scholes-Merton model", optional: true, links: [
          { kind: "read",  label: "An Intuitive Explanation of Black-Scholes - Gregory Gundersen", url: "https://gregorygundersen.com/blog/2024/09/28/black-scholes/" },
          { kind: "read",  label: "The Black-Scholes Model, course notes (PDF) - Martin Haugh, Columbia", url: "https://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf" },
          { kind: "video", label: "How to Derive the Black-Scholes Equation - Roman Paolucci", url: "https://www.youtube.com/watch?v=iMSUU_emIDQ" } ] }
      ]
    },
    {
      day: 7, week: 1, title: "Checkpoint 01", checkpoint: true,
      note: "No new reading today. Revisit Days 1-6, then attempt the notebook and quiz.",
      tasks: [
        { title: "Assignment 01", links: [
          { kind: "notebook", label: "Python notebook (Colab)", url: "https://colab.research.google.com/drive/1ln6ZbKtR2zufqEPxUDGGCIYmUtL-XfLy?usp=sharing" },
          { kind: "form",     label: "Submission form", url: "https://docs.google.com/forms/d/e/1FAIpQLSf-tgjNdk5NNFERTuFpnJkao4vGwyrBd5ofSH13RAoLojNlsg/viewform?usp=publish-editor" } ] },
        { title: "Quiz 01", links: [
          { kind: "quiz", label: "Quiz link", url: "https://docs.google.com/forms/d/e/1FAIpQLSd_IH75b4hXnjz1CiqoMnp7ypUQ8vkOF0WGutCuln0PA1EgSw/viewform?usp=publish-editor" } ] }
      ]
    },
    {
      day: 8, week: 2, title: "Delta and Gamma",
      tasks: [
        { title: "Option Greek - Delta", links: [
          { kind: "read",  label: "The Option Greeks: Delta, part 1 (Varsity)", url: "https://zerodha.com/varsity/chapter/the-option-greeks-delta-part-1/" },
          { kind: "read",  label: "Delta, part 2 (Varsity)", url: "https://zerodha.com/varsity/chapter/delta-part-2/" },
          { kind: "read",  label: "Delta, part 3 (Varsity)", url: "https://zerodha.com/varsity/chapter/delta-part-3/" },
          { kind: "video", label: "Delta explained", url: "https://www.youtube.com/watch?v=gZqzEF-Rlnw" } ] },
        { title: "Option Greek - Gamma", links: [
          { kind: "read",  label: "Gamma, part 1 (Varsity)", url: "https://zerodha.com/varsity/chapter/gamma-part-1/" },
          { kind: "read",  label: "Gamma, part 2 (Varsity)", url: "https://zerodha.com/varsity/chapter/gamma-part-2/" },
          { kind: "video", label: "Gamma explained", url: "https://www.youtube.com/watch?v=-TQThX2TBl0" } ] }
      ]
    },
    {
      day: 9, week: 2, title: "Theta, Vega and volatility",
      tasks: [
        { title: "Option Greek - Theta", links: [
          { kind: "read",  label: "Theta (Varsity)", url: "https://zerodha.com/varsity/chapter/theta/" },
          { kind: "video", label: "Theta explained", url: "https://www.youtube.com/watch?v=6RiHheBV9eM" } ] },
        { title: "Implied volatility", links: [
          { kind: "read",  label: "Implied volatility - Investopedia", url: "https://www.investopedia.com/terms/i/iv.asp" },
          { kind: "video", label: "Implied volatility explained", url: "https://www.youtube.com/watch?v=H-NHZq-skFo" } ] },
        { title: "Option Greek - Vega", links: [
          { kind: "read",  label: "Vega - Investopedia", url: "https://www.investopedia.com/terms/v/vega.asp" },
          { kind: "video", label: "Vega explained", url: "https://www.youtube.com/watch?v=MEVVXTHxS0k" } ] }
      ]
    },
    {
      day: 10, week: 2, title: "Bullish spreads",
      tasks: [
        { title: "Bull call spread", links: [
          { kind: "read",  label: "Bull call spread (Varsity)", url: "https://zerodha.com/varsity/chapter/bull-call-spread/" },
          { kind: "video", label: "Bull call spread", url: "https://www.youtube.com/watch?v=aiLOf45fQco" } ] },
        { title: "Bull put spread", links: [
          { kind: "read",  label: "Bull put spread (Varsity)", url: "https://zerodha.com/varsity/chapter/bull-put-spread/" },
          { kind: "video", label: "Bull put spread", url: "https://www.youtube.com/watch?v=K09cWfaMKHY" } ] },
        { title: "Call ratio back spread", links: [
          { kind: "read",  label: "Call ratio back spread (Varsity)", url: "https://zerodha.com/varsity/chapter/call-ratio-back-spread/" },
          { kind: "video", label: "Call ratio back spread", url: "https://www.youtube.com/watch?v=iGR39h9vDgM" } ] }
      ]
    },
    {
      day: 11, week: 2, title: "Bearish spreads",
      tasks: [
        { title: "Bear put spread", links: [
          { kind: "read",  label: "Bear put spread (Varsity)", url: "https://zerodha.com/varsity/chapter/bear-put-spread/" },
          { kind: "video", label: "Bear put spread", url: "https://www.youtube.com/watch?v=EAXH01Zkqf4" } ] },
        { title: "Bear call spread", links: [
          { kind: "read",  label: "Bear call spread (Varsity)", url: "https://zerodha.com/varsity/chapter/bear-call-spread/" },
          { kind: "video", label: "Bear call spread", url: "https://www.youtube.com/watch?v=OOq5PAy6Ccg" } ] },
        { title: "Put ratio back spread", links: [
          { kind: "read",  label: "Put ratio back spread (Varsity)", url: "https://zerodha.com/varsity/chapter/put-ratio-back-spread/" },
          { kind: "video", label: "Put ratio back spread", url: "https://www.youtube.com/watch?v=uIVQVfK6cgQ" } ] }
      ]
    },
    {
      day: 12, week: 2, title: "Straddles and strangles",
      tasks: [
        { title: "Long straddle", links: [
          { kind: "read",  label: "The long straddle (Varsity)", url: "https://zerodha.com/varsity/chapter/the-long-straddle/" },
          { kind: "video", label: "Long straddle", url: "https://www.youtube.com/watch?v=VJAUd6wrXUk" } ] },
        { title: "Short straddle", links: [
          { kind: "read",  label: "The short straddle (Varsity)", url: "https://zerodha.com/varsity/chapter/the-short-straddle/" },
          { kind: "video", label: "Short straddle", url: "https://www.youtube.com/watch?v=kTQancDLy-Y" } ] },
        { title: "The long and short strangle", links: [
          { kind: "read",  label: "The long & short strangle (Varsity)", url: "https://zerodha.com/varsity/chapter/the-long-short-strangle/" } ] }
      ]
    },
    {
      day: 13, week: 2, title: "Butterflies and max pain",
      tasks: [
        { title: "Butterfly spread", links: [
          { kind: "read",  label: "Butterfly spread - Upstox", url: "https://upstox.com/market-talk/butterfly-spread/" },
          { kind: "video", label: "Butterfly spread", url: "https://www.youtube.com/watch?v=IoiUt9C_I7U" } ] },
        { title: "Max pain theory", links: [
          { kind: "read",  label: "Max pain & PCR ratio (Varsity)", url: "https://zerodha.com/varsity/chapter/max-pain-pcr-ratio/" },
          { kind: "video", label: "Max pain explained", url: "https://www.youtube.com/watch?v=YMqo3uJ6YgM" } ] }
      ]
    },
    {
      day: 14, week: 2, title: "Checkpoint 02", checkpoint: true,
      note: "The final checkpoint. Build the strategies from Week 2 in code and take the last quiz.",
      tasks: [
        { title: "Assignment 02", links: [
          { kind: "notebook", label: "Python notebook (Colab)", url: "" },   // TODO
          { kind: "form",     label: "Submission form", url: "" } ] },       // TODO
        { title: "Quiz 02", links: [
          { kind: "quiz", label: "Quiz link", url: "" } ] }                  // TODO
      ]
    }
  ],

  faq: [
    { q: "Do I need any finance background?", a: "No. Day 1 starts with what a derivative is, and each day builds on the one before it." },
    { q: "When does new material appear?", a: "A new day unlocks every morning at 9:00 AM IST for 14 days, starting 23 December. Earlier days stay open, so you can catch up any time." },
    { q: "Where do I ask doubts?", a: "Dedicated mentors are available on the course WhatsApp group to resolve queries and help you along." },
    { q: "Do I need to know Python?", a: "The two checkpoint assignments are Python notebooks you can run in Google Colab in your browser. Basic familiarity helps, and the notebooks guide you through." },
    { q: "How much time does a day take?", a: "Each day has two or three topics. Each topic has a short reading and a video." }
  ],

  socials: [
    { icon: "instagram-logo", label: "Instagram", url: "https://www.instagram.com/fec_iitg/" },
    { icon: "linkedin-logo",  label: "LinkedIn",  url: "https://www.linkedin.com/company/finance-and-economics-club-iitg/" },
    { icon: "facebook-logo",  label: "Facebook",  url: "https://fb.me/financeclubiitg/" },
    { icon: "envelope-simple", label: "finneco_club@iitg.ac.in", url: "mailto:finneco_club@iitg.ac.in" }
  ]
};
