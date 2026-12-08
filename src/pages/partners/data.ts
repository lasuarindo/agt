// ============================================================================
// PARTNERS PAGE STATIC DATA
// ============================================================================

// Alternatif image berdasarkan kategori agar lebih relevan (seperti tas untuk luxury, sneakers untuk sport)
export const getModalImageByCategory = (category?: string) => {
  switch(category) {
    case 'lifestyle': return 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=1080&auto=format&fit=crop'; // Tas luxury
    case 'fashion': return 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1080&auto=format&fit=crop'; // Sepatu
    case 'beauty': return 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1080&auto=format&fit=crop'; // Kosmetik
    case 'tech': return 'https://images.unsplash.com/photo-1550009158-9effb6bb3b0c?q=80&w=1080&auto=format&fit=crop'; // Tech
    case 'health': return 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1080&auto=format&fit=crop'; // Obat
    case 'fnb': return 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1080&auto=format&fit=crop'; // Makanan
    default: return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1080&auto=format&fit=crop'; // Generik
  }
}