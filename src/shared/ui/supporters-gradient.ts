/** Tailwind gradient mapping by supporter id, kept out of `entities`. */
const SUPPORTER_GRADIENTS_BY_ID: Record<string, string> = {
  'telkom-indonesia': 'from-blue-500 to-blue-700',
  'indigo-creative-nation': 'from-purple-500 to-pink-500',
  'viisa-accelerator': 'from-[#1A1F71] to-[#F7B600]',
}

export const getSupporterGradient = (id?: string): string =>
  (id && SUPPORTER_GRADIENTS_BY_ID[id]) || 'from-gray-500 to-gray-700'