export function makeId(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export const updates = [
  "14 December 2026: Employed income - Bonus and commission",
  "2 December 2026: Property - Flats",
  "18 November 2026: Credit history - Defaults",
];

export const categories = [
  {
    slug: "applicants",
    title: "Applicants",
    intro: "Who can apply, including age and residency rules.",
    topics: [
      { title: "Minimum age", points: ["All applicants must be at least 21 when they apply.", "Anyone aged 17 or over who will live in the property must sign an occupier form."] },
      { title: "Maximum age", points: ["The mortgage must end before the oldest applicant turns 74.", "For interest only mortgages, the limit is 70.", "If the mortgage runs past the planned retirement age, we need proof of retirement income."] },
      { title: "Number of applicants", points: ["We accept up to four applicants.", "We use the income of the two highest earners only.", "All applicants are responsible for the full debt."] },
      { title: "First-time buyers", points: ["A first-time buyer is someone who has never owned a home in the UK or abroad.", "The minimum deposit is 5% for a house and 10% for a flat.", "At least one applicant must have 12 months of UK credit history."] },
      { title: "Foreign nationals", points: ["Applicants with permanent rights to live in the UK are treated under our standard rules.", "Other applicants need at least 12 months left on their visa.", "Visa holders must have lived in the UK for 2 years and need a 15% deposit."] },
    ],
  },
  {
    slug: "credit-history",
    title: "Credit history",
    intro: "How we treat past credit problems. All cases must also pass our credit score.",
    topics: [
      { title: "CCJs", points: ["No CCJs are allowed in the last 3 years.", "One older CCJ is accepted if it was £400 or less and has been paid.", "We ignore CCJs registered more than 6 years ago."] },
      { title: "Defaults", points: ["No defaults are allowed in the last 24 months.", "Up to two older defaults are accepted if they total £750 or less.", "All defaults must be paid before application."] },
      { title: "Missed payments", points: ["No missed mortgage or rent payments are allowed in the last 24 months.", "One missed payment on a card or loan is accepted in the last 12 months.", "All accounts must be up to date when you apply."] },
      { title: "Bankruptcy and IVAs", points: ["We do not accept anyone who has ever been bankrupt.", "We do not accept anyone who has ever had an IVA or debt relief order.", "This applies even if it has been discharged."] },
      { title: "Debt management plans and payday loans", points: ["A debt management plan must have finished at least 3 years ago.", "No payday loans are allowed in the last 12 months.", "We do not accept anyone who has had a home repossessed."] },
    ],
  },
  {
    slug: "employed-income",
    title: "Employed income",
    intro: "Income we accept from people who work for an employer.",
    topics: [
      { title: "Permanent employment", points: ["Applicants must have been in their job for at least 3 months.", "A shorter time is accepted with 12 months of continuous work before it.", "We need the last 3 monthly payslips."] },
      { title: "Bonus and commission", points: ["We use 50% of regular bonus or commission.", "Monthly payments must show on the last 3 payslips.", "Yearly bonuses need proof for the last 2 years, and we use the lower amount."] },
      { title: "Overtime", points: ["We use 50% of regular overtime.", "We use 100% if the contract guarantees it.", "Overtime must show on the last 3 payslips."] },
      { title: "Fixed-term contracts", points: ["The contract must have at least 6 months left.", "Applicants need 12 months of contract work in the same field.", "Gaps between contracts must not be longer than 8 weeks."] },
      { title: "Zero-hours contracts", points: ["Applicants need 12 months with the same employer.", "We use the average income over the last 12 months.", "We need the latest P60 and 3 months of payslips."] },
    ],
  },
  {
    slug: "self-employed-income",
    title: "Self-employed income",
    intro: "Rules for sole traders, partners, company directors and contractors.",
    topics: [
      { title: "Who is self-employed", points: ["Anyone who owns 25% or more of a business is treated as self-employed.", "Sole traders and partners are always treated as self-employed."] },
      { title: "Trading history", points: ["We need at least 2 years of trading.", "One year is considered if the loan is 80% of the property value or less.", "We do not use projected income."] },
      { title: "Sole traders and partners", points: ["We use the average net profit from the last 2 years.", "If the latest year is lower, we use the latest year only.", "We need 2 years of tax calculations."] },
      { title: "Limited company directors", points: ["We use salary plus dividends, averaged over 2 years.", "Salary plus a share of net profit can be used if the applicant owns at least 50%.", "We need 2 years of company accounts."] },
      { title: "Day-rate contractors", points: ["The minimum day rate is £250.", "Yearly income is the day rate, times 5 days, times 46 weeks.", "Applicants need 12 months of contracting history."] },
    ],
  },
  {
    slug: "other-income",
    title: "Other income",
    intro: "Income that does not come from work.",
    topics: [
      { title: "Pension income", points: ["We use 100% of state, workplace and private pension income.", "Income must be guaranteed for the full mortgage term.", "We need a pension statement from the last 12 months."] },
      { title: "Benefits", points: ["We use 100% of disability and carer benefits.", "We use 50% of child benefit if the child is under 13.", "We do not accept housing benefit or jobseeker payments."] },
      { title: "Maintenance", points: ["We use 100% of maintenance set by a court order.", "We use 50% of maintenance from a private agreement.", "Payments must have been received for 6 months and have 5 years left."] },
      { title: "Rental income", points: ["We use 50% of net rental profit.", "The profit must show on the last 2 tax calculations.", "Income from short holiday lets is not accepted."] },
      { title: "Income we do not accept", points: ["We do not accept gambling winnings, student loans or income from lodgers.", "We do not accept income paid in cryptocurrency.", "We do not accept one-off payments."] },
    ],
  },
  {
    slug: "affordability",
    title: "Affordability",
    intro: "How much we can lend and which costs we include.",
    topics: [
      { title: "Income multiples", points: ["The standard maximum loan is 4.5 times income.", "The maximum is 5 times income if joint or sole income is £80,000 or more and the deposit is at least 15%.", "The maximum is 4 times income if the deposit is below 10%."] },
      { title: "Credit cards and loans", points: ["We include 3% of any credit card balance as a monthly cost.", "We include all loan and car finance payments with more than 6 months left.", "Debts repaid before completion can be left out."] },
      { title: "Student loans", points: ["We include student loan payments shown on payslips.", "Student loan balances do not need to be repaid."] },
      { title: "Children and dependants", points: ["We include a monthly cost for every child or dependent adult.", "Childcare costs and school fees must be declared.", "Expected changes, such as a new baby, must also be declared."] },
      { title: "Other mortgages", points: ["We include the full payment on any other home.", "Let properties can be left out if the rent covers 125% of the mortgage payment.", "Applicants can have up to three other mortgaged properties."] },
    ],
  },
  {
    slug: "loan-and-deposit",
    title: "Loan and deposit",
    intro: "Loan sizes, loan to value limits, terms and deposits.",
    topics: [
      { title: "Loan size", points: ["The minimum loan is £30,000.", "The maximum loan is £1,500,000.", "Loans above £1,000,000 are checked by a senior underwriter."] },
      { title: "Loan to value", points: ["Up to 95% is available for loans up to £400,000.", "Up to 90% is available for loans up to £600,000.", "Up to 85% is available for loans up to £800,000.", "Up to 75% is available for loans up to £1,500,000."] },
      { title: "Mortgage term", points: ["The minimum term is 5 years.", "The maximum term is 38 years.", "The maximum interest only term is 25 years."] },
      { title: "Gifted deposits", points: ["Gifts are accepted from parents, grandparents, brothers, sisters and children.", "The person giving the money must sign a letter saying it is not a loan.", "They must not own any part of the property."] },
      { title: "Deposits we do not accept", points: ["We do not accept deposits from personal loans or credit cards.", "We do not accept cash deposits or gambling winnings.", "Cryptocurrency must be sold and held in a UK bank account for 3 months."] },
    ],
  },
  {
    slug: "property",
    title: "Property",
    intro: "Property types we accept and decline.",
    topics: [
      { title: "Location and value", points: ["We lend in England, Scotland and Wales.", "We do not lend in Northern Ireland, the Channel Islands or the Isle of Man.", "The property must be worth at least £75,000."] },
      { title: "Flats", points: ["The maximum loan to value for flats is 90%.", "Buildings can have up to 10 floors.", "Flats must be at least 32 square metres.", "Flats above shops are considered if the loan is 75% of the value or less."] },
      { title: "New build", points: ["New build houses are accepted up to 90% loan to value.", "New build flats are accepted up to 80% loan to value.", "A 10-year building warranty is needed."] },
      { title: "Leasehold", points: ["At least 80 years must be left on the lease at application.", "Yearly ground rent must not be more than 0.1% of the property value.", "Ground rent that doubles during the lease is not accepted."] },
      { title: "Properties we do not accept", points: ["We do not accept mobile homes, houseboats or timeshares.", "We do not accept homes with spray foam in the roof.", "We do not accept homes without a working kitchen and bathroom."] },
    ],
  },
  {
    slug: "interest-only",
    title: "Interest only",
    intro: "Extra rules when the loan is not repaid each month.",
    topics: [
      { title: "Interest only income", points: ["A sole applicant needs an income of at least £70,000.", "Joint applicants need at least £95,000 between them.", "Bonus and overtime are not included in these limits."] },
      { title: "Interest only loan to value", points: ["The maximum for interest only is 70% loan to value.", "A part interest only mortgage can go up to 80%.", "The interest only part must still be 70% or less."] },
      { title: "Selling the home to repay", points: ["The home must have at least £200,000 of equity.", "The equity must be at least £275,000 in London."] },
      { title: "Other ways to repay", points: ["We accept UK investments, pensions and the sale of a second property.", "We use 80% of the current value of investments.", "We use 25% of the current value of a pension."] },
      { title: "Repayment plans we do not accept", points: ["We do not accept an expected inheritance.", "We do not accept cryptocurrency or expected bonuses.", "First-time buyers cannot use interest only."] },
    ],
  },
  {
    slug: "loan-purpose",
    title: "Loan purpose",
    intro: "What the mortgage can be used for.",
    topics: [
      { title: "Remortgage", points: ["The applicant must have owned the property for at least 6 months.", "The maximum loan to value for a remortgage is 90%.", "All owners must be part of the application."] },
      { title: "Home improvements", points: ["Extra borrowing for home improvements is allowed up to 85% loan to value.", "We need quotes if the work costs more than £50,000."] },
      { title: "Debt consolidation", points: ["Borrowing to repay debts is allowed up to 75% loan to value.", "The maximum amount is £40,000.", "The debts must be repaid when the mortgage completes."] },
      { title: "Moving a mortgage", points: ["Customers can move their current rate to a new home.", "Both transactions should complete on the same day.", "The customer must pass our current criteria."] },
      { title: "Purposes we do not accept", points: ["We do not lend for gambling, tax bills or business costs.", "We do not lend to buy cryptocurrency or shares.", "We do not lend on homes that will be rented out."] },
    ],
  },
];