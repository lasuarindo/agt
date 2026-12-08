import InvestorGrid from '@/pages/partners/sections/investors/InvestorGrid'

/**
 * Backers and investors on `/partners`. Variant B (grid) was chosen from the
 * dev preview; `InvestorGrid` owns the layout and reads the investor entity.
 */
export default function InvestorsSection() {
  return <InvestorGrid />
}
