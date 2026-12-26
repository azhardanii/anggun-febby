/**
 * ANGGUN FEBBY - EDITORIAL STORE dan WFA INTERACTION SCRIPT
 * - Bilingual Switcher (ID <-> EN)
 * - Responsive Hero Video
 * - Product Grid dan Bundle Grid (Direct Redirect to Lynk.id)
 * - Destination Filter, Search dan Quick Guide Modal
 * - Video Reels Player, Mobile Drawer dan Scroll Reveal
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const rp = (num) => 'Rp' + Number(num || 0).toLocaleString('id-ID');
  const LYNK_URL = 'https://lynk.id/febbyanggun';

  // ==========================================================================
  // 1. RESPONSIVE HERO VIDEO
  // ==========================================================================
  const heroVideo = document.getElementById('hero-video');
  function updateHeroVideo() {
    if (!heroVideo) return;
    const isMobile = window.innerWidth <= 768;
    const targetSrc = isMobile
      ? 'assets/videos/video-hero-mobile.webm'
      : 'assets/videos/video-hero.webm';

    if (heroVideo.dataset.activeSrc !== targetSrc) {
      heroVideo.dataset.activeSrc = targetSrc;
      heroVideo.src = targetSrc;
      heroVideo.load();
      const playPromise = heroVideo.play();
      if (playPromise !== undefined) {
        playPromise.catch(function () { });
      }
    }
  }

  updateHeroVideo();
  let videoResizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(videoResizeTimer);
    videoResizeTimer = setTimeout(updateHeroVideo, 200);
  });

  // ==========================================================================
  // 2. TRANSLATIONS (ID <-> EN) - PRESERVING HERO HEADLINE
  // ==========================================================================
  const translations = {
    id: {
      nav_tools: 'WFA Tools',
      nav_bundle: 'Coaching',
      nav_reviews: 'Testimoni',
      nav_destinations: 'Trip',
      nav_journal: 'Travel Journal',
      nav_story: 'Ceritaku',
      nav_socials: 'Media Sosial',
      nav_faq: 'FAQ dan Bantuan',
      nav_join: 'Join Komunitas WFA',
      drawer_start: 'Join Komunitas WFA →',
      story_play: '▶ Putar',

      pathways_title: 'Temukan Peluang Kerja<br class="hero-br-desktop"> dari <em>Seluruh Dunia</em>',
      pathways_sub: 'Punya mimpi jadi <em>digital nomad</em> seperti aku? Temukan langkah awal untuk mendapatkan pekerjaan <em>remote</em>, klien lokal hingga internasional, dan membangun penghasilan dari mana saja.',
      pathways_cta: 'Mulai dari Sini',
      free_intro_title: 'Ingin Punya Penghasilan dari <em>Produk Digital?</em>',
      free_intro_desc: 'Kamu bisa dapet <em>passive income</em> harian dengan cara ini.<br class="hero-br-desktop"> Cukup buat sekali, lalu jual berkali-kali.',
      free_intro_cta: 'Pelajari dari Sini',
      free_badge: '🎁 Gratis · Bayar Suka-Suka',
      free_title: 'Mengenal WFA dari<br><span><em>Product Digital</em></span> with Lynk',
      free_desc: 'Baru mau mulai membangun penghasilan dari produk digital agar bisa kerja fleksibel dari mana saja? Mulai langkah pertamamu lewat panduan pengantar ini dengan sistem <strong>bayar suka-suka (mulai dari Rp 0)</strong>.',
      free_pt_1: 'Pengenalan ekosistem WFA dan peluang product digital',
      free_pt_2: 'Cara kerja praktis membangun aset digital di Lynk',
      free_pt_3: 'Akses langsung tanpa minimum harga, bayar seikhlasnya',
      free_btn: 'Dapatkan Aksesnya',
      free_price: 'Rp 0 / Suka-Suka',
      free_note: 'Akses instan via Lynk.id',

      remote_desc: 'Akses database lowongan, program, dan tools untuk bekerja dari mana saja.',
      remote_card_4: 'Work dan Travel Dashboard',

      toolkit_eyebrow: 'Digital Toolkit dan Templates',
      toolkit_title: 'WFA Tools dan Template <em>Buat Kamu</em>',
      toolkit_desc: 'Koleksi produk digital siap pakai yang berhasil membantu ribuan orang membuat konten dan menghasilkan cuan lebih mudah',

      hero_eyebrow: 'Digital Nomad · WFA Educator · Travel Creator',
      hero_title: 'Work <span class="hero-word-pop">Anywhere.</span><br><em class="travel-brush hero-word-pop hero-word-pop--second">Travel</em> Everywhere.',
      hero_sub: '<strong style="font-size:22px">Hai aku Anggun,</strong> seorang <em>digital nomad</em> yang bekerja sambil keliling dunia.<br class="hero-br-desktop"> Aku berbagi cara mendapatkan penghasilan dari dunia digital<br class="hero-br-desktop"> dan menemukan peluang global agar kamu bisa <em>bekerja dari mana saja</em>.',
      hero_cta_primary: 'Peluang WFA',
      hero_cta_secondary: 'Mulai Coaching',
      hero_cta_travel: 'Travel With Me',
      hero_cta_collab: 'Collaboration',
      hero_scroll: 'Scroll ke bawah',
      proof_1: 'pembeli dan komunitas aktif',
      proof_2: 'rating rata-rata panduan',
      proof_3_title: 'Instan',
      proof_3: 'akses digital selamanya',
      ppb_buyer_title: 'Product Buyers',
      ppb_buyer_desc: 'Trusted by thousands of global dreamers.',
      ppb_comm_title: 'Community Members',
      ppb_comm_desc: 'A growing community of WFA enthusiasts.',
      ppb_mentees_title: 'Mentees Guided',
      ppb_mentees_desc: 'Let\'s grow your WFA journey together.',

      path_1_label: 'Lokal',
      path_1_badge: 'Info Lowongan Tiap Minggu',
      path_1_heading: 'Cari Kerja Remote Lokal',
      path_1_desc: 'Kurasi info lowongan kerja remote dan WFA dari berbagai perusahaan lokal untuk kamu yang ingin kerja fleksibel.',
      path_1_btn: 'Cari Info Lowongan',
      path_2_label: 'Internasional',
      path_2_badge: 'TOP 100+ Kerja WFA',
      path_2_heading: 'Cari Kerja Remote Internasional',
      path_2_desc: 'Daftar kurasi TOP 100+ peluang kerja remote dan bisnis global di berbagai negara buat kamu yang siap go-international.',
      path_2_btn: 'Dapatkan Daftar Kerja',
      path_3_badge: 'Travel dan Work Database',
      path_3_heading: 'Peluang Kerja Remote Sambil Travelling',
      path_3_desc: 'Database 111+ program di 35 negara: paid trip, free hotel stay, UGC, hingga remote work untuk kerja sambil keliling dunia.',
      path_3_btn: 'Lihat Database Peluang',

      tools_eyebrow: 'Produk Bundle WFA',
      tools_heading: 'Produk Bundle <em>Pilihan</em>',
      tools_desc: 'Paket lengkap panduan kerja remote, template kreator, AI assistant, dan tools WFA siap pakai untuk mulai berkarya dari mana aja.',
      filter_all: 'Semua Bundle',
      filter_creator: 'Creator',
      filter_wfa: 'Traveller',
      filter_income: 'AI dan Manifesting',
      add_to_cart: 'Dapatkan Akses',

      bundle_eyebrow: 'COACHING WFA',
      bundle_title: 'Ingin Mulai, tapi Masih Bingung <em>Harus dari Mana?</em>',
      bundle_lead: 'Mari susun langkahmu bersamaku. Lewat <em>coaching</em> langsung, aku akan mendampingimu memahami <em>content creation</em>, produk digital, dan peluang kerja <em>remote</em>, dirancang sesuai tujuanmu.',
      coaching_proof_num: '<span class="proof-amp">&amp;</span> <span class="proof-digits">1.288+</span>',
      coaching_proof_label: 'Teman Belajar yang<br>Telah Bergabung',
      coaching_btn: 'Daftar Coaching',

      testi_eyebrow: 'KATA MEREKA',
      testi_heading_swf: 'Cerita Nyata <em>Dari Mereka</em>',
      testi_stat: '★ 4.9/5 dari 1.000+ Alumni',
      testi_title: 'Cerita Nyata Dari Mereka',
      testi_sub: 'Cerita nyata dari teman-teman alumni Sekolah WFA yang sekarang bisa kerja dan berpenghasilan dari mana aja.',
      testi_filter_all: 'Semua Cerita (14)',
      testi_filter_nomad: '✈️ Nomad dan Traveling (5)',
      testi_filter_creator: '💼 Creator dan Bisnis (4)',
      testi_filter_beginner: '🌱 Pemula dan Transisi (5)',
      testi_more: 'Lihat Semua Testimoni',
      testi_less: 'Tampilkan Lebih Sedikit',

      travel_badge: 'Travel With Me',
      travel_title: 'Biar hidup nggak cuma soal kerja, yuk <em>ambil jeda</em>',
      travel_subtitle: 'ciptakan cerita, dan jelajahi dunia bareng aku.',
      travel_hashtag: 'Bersama #BisaKelilingDunia',
      trips_title: 'Trip <em>Selanjutnya</em>',
      trips_sub: 'Siap untuk petualangan berikutnya?',
      travel_banner_desc: 'Bergabung dengan komunitas kami untuk mendapatkan update trip, tips traveling, dan inspirasi perjalanan lainnya.',

      comm_eyebrow: 'Komunitas Pekerja WFA',
      comm_title: 'Work And Travel <em>Better Together</em>',
      comm_sub: 'Temukan koneksi baru bersama remote worker, creator, dan traveler. Let\'s earn, learn, and explore together!',
      comm_join_btn: 'Join Community',

      collab_badge: '💼 Collaboration',
      collab_title: 'Punya Ide Seru?<br><em>Mari Wujudkan Bersama!</em>',
      collab_desc: 'Terbuka untuk kolaborasi dengan brand, bisnis, dan partner yang ingin menciptakan karya serta pengalaman bermakna bersama.',
      collab_btn: 'Mulai Diskusi',

      dest_eyebrow: 'Catatan Perjalanan',
      dest_title: 'Work from Anywhere,<br><em>Live as a Digital Nomad</em>',
      dest_sub: 'Temukan inspirasi destinasi untuk bekerja sambil menjelajahi dunia,<br>lengkap dengan panduan biaya hidup di berbagai kota dan negara.',
      dest_search_placeholder: 'Cari negara, kota, atau kafe ramah nomad...',
      dest_popular_label: 'Populer:',
      dest_chip_all: 'Semua Destinasi',
      dest_wifi_label: 'Wi-Fi dan Karakter',
      dest_bali_blurb: 'Surga tropis kreator. Kafe di antara persawahan Ubud hingga beach club Canggu, perpaduan seimbang antara ritme kerja dan alam.',
      dest_bali_cost: '$600 - $1.200 / bln',
      dest_bali_btn: 'Buka Field Guide Bali',
      dest_tokyo_blurb: 'Megacity paling efisien di dunia. Internet fiber 150+ Mbps di setiap sudut, kafe ramah laptop hingga larut malam di Shibuya dan Daikanyama.',
      dest_tokyo_cost: '$1.200 - $2.000 / bln',
      dest_tokyo_wifi: '150+ Mbps · Safe dan Focused',
      dest_tokyo_btn: 'Buka Field Guide Tokyo',
      dest_vn_blurb: 'Kafe berkarakter di Da Nang dan Hoi An dengan biaya hidup terjangkau, internet ngebut, dan komunitas nomad yang aktif.',
      dest_vn_cost: '$550 - $1.000 / bln',
      dest_vn_wifi: '100+ Mbps · Cafe Culture',
      dest_vn_btn: 'Buka Field Guide Vietnam',
      dest_nz_blurb: 'Bekerja dikelilingi pegunungan salju dan danau alpine Queenstown. Destinasi impian untuk deep work dan mindful remote living sejati.',
      dest_nz_cost: '$1.200 - $2.000 / bln',
      dest_nz_btn: 'Buka Field Guide NZ',
      dest_bridge_title: 'Mau Rekomendasi<br><em>Kota atau Negara</em> Lainnya?',
      dest_bridge_btn: 'Ngobrol di Komunitas',

      stories_eyebrow: 'Cerita Perjalanan',
      stories_title: 'Dari Desa Bisa Kerja<br>Sambil <em>Keliling Dunia</em>',
      stories_sub: 'Dulu, aku hanyalah anak desa yang harus berjuang lewat beasiswa demi bisa sekolah. Kini, aku bisa berkarya sebagai <em>content creator</em>, mendapat <em>passive income</em> dari produk digital, bekerja dengan <em>klien lokal hingga internasional</em>, bebas kerja dari mana saja sambil keliling dunia, dan slow living di beberapa negara.',
      stories_follow: 'Cerita Selengkapnya',

      connect_eyebrow: 'MEDIA SOSIAL dan KONTEN',
      connect_title: 'Intip Keseharian dan Konten Terbaruku',
      connect_sub: 'Di media sosial, aku rutin spill tips kerja WFA, review spot ngopi estetik di berbagai negara, behind the scenes, dan daily vlog perjalanan:',
      connect_ig_desc: 'Tips WFA, Rekomendasi dan Dokumentasi Momen',
      connect_ig_btn: 'Follow di Instagram ↗',
      connect_tt_desc: 'Konten Santai, Behind The Scenes dan Reality WFA',
      connect_tt_btn: 'Nonton di TikTok ↗',
      connect_yt_desc: 'Travel Vlog dan Dokumentasi Keliling Dunia',
      connect_yt_btn: 'Subscribe di YouTube ↗',

      faq_eyebrow: 'FAQ dan Bantuan',
      faq_title: 'Pertanyaan <em>Umum</em>',
      faq_sub: 'Semua hal penting seputar akses produk, bimbingan, dan cara kolaborasi bersama Anggun.',
      faq_1_q: 'Produknya dikirim dalam bentuk apa?',
      faq_1_a: 'Semua panduan dan WFA tools tersedia dalam format digital (PDF, Notion template, spreadsheet) di Lynk.id. Link akses langsung aktif setelah pembayaran.',
      faq_2_q: 'Apakah akses materinya berlaku selamanya?',
      faq_2_a: 'Ya! Sekali akses, kamu bisa membuka dan mengunduh ulang kapan pun serta mendapat pembaruan materi gratis.',
      faq_3_q: 'Bagaimana cara berkolaborasi atau meminta rate card?',
      faq_3_a: 'Kamu bisa chat langsung via WhatsApp atau DM Instagram @anggunfebby.s untuk campaign brand, review destinasi, atau sponsorship.',
      faq_4_q: 'Bagaimana kalau aku masih bingung mulai dari mana?',
      faq_4_a: 'Kamu bisa gabung komunitas WFA gratis terlebih dulu atau langsung chat tim lewat WhatsApp untuk arahan produk yang paling sesuai.',

      floating_top: 'ke Atas',
      modal_btn: 'Lihat WFA Tools Buat Traveling'
    },
    en: {
      nav_tools: 'WFA Tools',
      nav_bundle: 'Coaching',
      nav_reviews: 'Testimonials',
      nav_destinations: 'Trip',
      nav_journal: 'Travel Journal',
      nav_story: 'My Story',
      nav_socials: 'Socials',
      nav_faq: 'FAQ and Help',
      nav_join: 'Join Community',
      drawer_start: 'Join WFA Community →',

      hero_eyebrow: 'Digital Nomad · WFA Educator · Travel Creator',
      hero_title: 'Work <span class="hero-word-pop">Anywhere.</span><br><em class="travel-brush hero-word-pop hero-word-pop--second">Travel</em> Everywhere.',
      hero_sub: `<strong style="font-size:22px">Hi I'm Anggun,</strong> a <em>digital nomad</em> working while traveling the world.<br class="hero-br-desktop"> I share how to build income in the digital world<br class="hero-br-desktop"> and discover global opportunities so you can <em>work from anywhere</em> too.`,
      hero_cta_primary: 'WFA Opportunities',
      hero_cta_secondary: 'Start Coaching',
      hero_cta_travel: 'Travel With Me',
      hero_cta_collab: 'Collaboration',
      hero_scroll: 'Scroll down',
      proof_1: 'active readers and buyers',
      proof_2: 'average guide rating',
      proof_3_title: 'Instant',
      proof_3: 'lifetime digital access',
      ppb_buyer_title: 'Product Buyers',
      ppb_buyer_desc: 'Trusted by thousands of global dreamers.',
      ppb_comm_title: 'Community Members',
      ppb_comm_desc: 'A growing community of WFA enthusiasts.',
      ppb_mentees_title: 'Mentees Guided',
      ppb_mentees_desc: 'Let\'s grow your WFA journey together.',
      story_play: '▶ Play',

      pathways_title: 'Find Work Opportunities<br class="hero-br-desktop"> <em>Around the World</em>',
      pathways_sub: 'Dreaming of becoming a <em>digital nomad</em> like me? Discover your first steps to landing <em>remote</em> work, working with local and international clients, and building income from anywhere.',
      pathways_cta: 'Start Here',
      path_1_label: 'Local',
      path_1_badge: 'Weekly Local Openings',
      path_1_heading: 'Find Local Remote Jobs',
      path_1_desc: 'Curated local remote and WFA job openings updated weekly for anyone starting a flexible career.',
      path_1_btn: 'Browse Job Openings',
      path_2_label: 'International',
      path_2_badge: 'TOP 100+ Global WFA',
      path_2_heading: 'Find International Remote Jobs',
      path_2_desc: 'Curated list of TOP 100+ global remote work and business opportunities across countries.',
      path_2_btn: 'Get Job List',
      path_3_badge: 'Travel and Work Database',
      path_3_heading: 'Remote Work While Traveling',
      path_3_desc: 'Database of 111+ programs across 35 countries: paid trips, free hotel stays, UGC, and remote work.',
      path_3_btn: 'Explore Database',

      free_intro_title: 'Want to Earn Income from <em>Digital Products?</em>',
      free_intro_desc: 'You don’t have to work in an office to start making money. Learn how to create and sell digital products that can become a reliable source of <em>passive income</em>. Create once, sell over and over again.',
      free_intro_cta: 'Learn from Here',
      free_badge: '🎁 Free · Pay What You Want',
      free_title: 'Getting Started with WFA<br>via <span><em>Digital Products</em></span> on Lynk',
      free_desc: 'Ready to start building digital product income so you can work flexibly from anywhere? Take your first step with this starter guide on a <strong>pay-what-you-want basis (starting from Rp 0)</strong>.',
      free_pt_1: 'Introduction to the WFA ecosystem and digital product opportunities',
      free_pt_2: 'Practical workflow to build your digital assets on Lynk',
      free_pt_3: 'Instant access with no minimum price, pay what feels right',
      free_btn: 'Get Instant Access',
      free_price: 'Rp 0 / Pay What You Want',
      free_note: 'Instant access via Lynk.id',

      remote_desc: 'Access a curated database of remote jobs, global programs, and tools to work from anywhere.',
      remote_card_4: 'Work and Travel Dashboard',

      toolkit_eyebrow: 'Digital Toolkit and Templates',
      toolkit_title: 'WFA Tools and Templates <em>For You</em>',
      toolkit_desc: 'A collection of ready-to-use digital products that have helped thousands create content and earn income more easily.',

      tools_eyebrow: 'WFA Digital Bundles',
      tools_heading: 'Featured <em>WFA Bundles</em>',
      tools_desc: 'Complete digital product bundles featuring remote-work guides, creator templates, AI assistants, and WFA tools ready to launch your location-independent life.',
      filter_all: 'All Bundles',
      filter_creator: 'Creator',
      filter_wfa: 'Traveller',
      filter_income: 'AI and Manifesting',
      add_to_cart: 'Get Access',

      bundle_eyebrow: 'WFA COACHING',
      bundle_title: 'Want to Start, but Still Unsure <em>Where to Begin?</em>',
      bundle_lead: 'Let’s map out your next steps together. Through live <em>coaching</em>, I will guide you through <em>content creation</em>, digital products, and <em>remote</em> work opportunities, tailored to your goals.',
      coaching_proof_num: '<span class="proof-amp">&amp;</span> <span class="proof-digits">1,288+</span>',
      coaching_proof_label: 'Fellow Learners Who<br>Have Joined',
      coaching_btn: 'Join Coaching',

      testi_eyebrow: 'TESTIMONIALS',
      testi_heading_swf: 'Real Stories <em>From Them</em>',
      testi_stat: '★ 4.9/5 from 1,000+ Alumni',
      testi_title: 'Real Stories From Them',
      testi_sub: 'Real stories from Sekolah WFA alumni who now work and earn from anywhere.',
      testi_filter_all: 'All Stories (14)',
      testi_filter_nomad: '✈️ Nomad and Traveling (5)',
      testi_filter_creator: '💼 Creator and Business (4)',
      testi_filter_beginner: '🌱 Beginners and Transitions (5)',
      testi_more: 'See More Testimonials (+11 Stories)',
      testi_less: 'Show Top 3 Featured Stories',

      travel_badge: 'Travel With Me',
      travel_title: 'So life isn’t just about work, take <em>a pause</em>',
      travel_subtitle: 'create stories, and explore the world with me.',
      travel_hashtag: 'Together #BisaKelilingDunia',
      trips_title: 'Upcoming <em>Trips</em>',
      trips_sub: 'Ready for your next adventure?',
      travel_banner_desc: 'Join our community to get trip updates, travel tips, and inspiration for your next journey.',

      comm_eyebrow: 'Global WFA Community',
      comm_title: 'Work And Travel <em>Better Together</em>',
      comm_sub: 'Find new connections with remote workers, creators, and travelers. Let\'s earn, learn, and explore together!',
      comm_join_btn: 'Join Community',

      collab_badge: '💼 Collaboration',
      collab_title: 'Have an Exciting Idea?<br><em>Let’s Bring It to Life Together!</em>',
      collab_desc: 'Open for collaboration with brands, businesses, and partners who want to create meaningful work and experiences together.',
      collab_btn: 'Start a Conversation',

      dest_eyebrow: 'Travel Logs',
      dest_title: 'Work from Anywhere,<br><em>Live as a Digital Nomad</em>',
      dest_sub: 'Find destination inspiration to work while exploring the world,<br>complete with living-cost guides across cities and countries.',
      dest_search_placeholder: 'Search country, city, or nomad cafe...',
      dest_popular_label: 'Popular:',
      dest_chip_all: 'All Destinations',
      dest_wifi_label: 'Wi-Fi and Vibe',
      dest_bali_blurb: 'A creator’s tropical paradise. From rice-field cafes in Ubud to beach clubs in Canggu, balancing focused work with island nature.',
      dest_bali_cost: '$600 - $1,200 / mo',
      dest_bali_btn: 'Open Bali Field Guide',
      dest_tokyo_blurb: 'The world’s most efficient megacity. 150+ Mbps fiber internet everywhere and laptop-friendly cafes in Shibuya and Daikanyama.',
      dest_tokyo_cost: '$1,200 - $2,000 / mo',
      dest_tokyo_wifi: '150+ Mbps · Safe and Focused',
      dest_tokyo_btn: 'Open Tokyo Field Guide',
      dest_vn_blurb: 'Vibrant cafes in Da Nang and Hoi An with affordable living costs, fast internet, and a thriving digital nomad community.',
      dest_vn_cost: '$550 - $1,000 / mo',
      dest_vn_wifi: '100+ Mbps · Cafe Culture',
      dest_vn_btn: 'Open Vietnam Field Guide',
      dest_nz_blurb: 'Work surrounded by snow-capped peaks and Queenstown’s alpine lakes. A dream destination for deep work and mindful remote living.',
      dest_nz_cost: '$1,200 - $2,000 / mo',
      dest_nz_btn: 'Open NZ Field Guide',
      dest_bridge_title: 'Want Recommendations for<br><em>Other Cities or Countries?</em>',
      dest_bridge_btn: 'Chat in the Community',

      stories_eyebrow: 'Travel Journey Map',
      stories_title: 'From a Village Working<br>While <em>Traveling the World</em>',
      stories_sub: 'I used to be a village kid fighting through scholarships just to stay in school. Today, I create <em>content</em>, earn <em>passive income</em> from digital products, work with <em>local and international clients</em>, and enjoy the freedom to work from anywhere while traveling the world and slow living across countries.',
      stories_follow: 'Read Full Story',

      connect_eyebrow: 'SOCIALS and CONTENT',
      connect_title: 'See My Daily Life and Latest Content',
      connect_sub: 'On social media, I share practical WFA tips, aesthetic cafe finds worldwide, behind-the-scenes moments, and travel vlogs:',
      connect_ig_desc: 'WFA Tips, Recommendations and Story Moments',
      connect_ig_btn: 'Follow on Instagram ↗',
      connect_tt_desc: 'Casual Clips, Behind The Scenes and WFA Reality',
      connect_tt_btn: 'Watch on TikTok ↗',
      connect_yt_desc: 'Travel Vlogs and World Travel Documentaries',
      connect_yt_btn: 'Subscribe on YouTube ↗',

      faq_eyebrow: 'FAQ and Help',
      faq_title: 'Frequently Asked <em>Questions</em>',
      faq_sub: 'Everything you need to know about product access, coaching, and collaborating with Anggun.',
      faq_1_q: 'How are the digital products delivered?',
      faq_1_a: 'All guides and tools are digital files (PDFs, Notion templates, spreadsheets) via Lynk.id with instant download access right after checkout.',
      faq_2_q: 'Do I get lifetime access?',
      faq_2_a: 'Yes! Once unlocked, you can re-download anytime and receive free ongoing material updates.',
      faq_3_q: 'How can brands collaborate or request a rate card?',
      faq_3_a: 'You can reach out directly via WhatsApp or Instagram DM @anggunfebby.s for campaigns, destination reviews, or sponsorships.',
      faq_4_q: 'What if I’m unsure where to begin?',
      faq_4_a: 'Join the free WFA community first or chat via WhatsApp for recommendations on the best starting kit.',

      floating_top: 'to Top',
      modal_btn: 'Explore WFA Tools For Traveling'
    }
  };

  let currentLang = localStorage.getItem('anggun_lang') || 'id';

  // ==========================================================================
  // 3. BUNDLE PRODUCTS DATA (DIRECT REDIRECT TO LYNK.ID)
  // ==========================================================================
  const products = [
    {
      id: 'creator',
      category: 'creator',
      theme: 'c3',
      coverImg: 'assets/bundle-creator.png',
      tag: { id: 'Terpopuler', en: 'Most Popular' },
      name: { id: 'Bundle Creator', en: 'Bundle Creator' },
      items: {
        id: [
          'Creator Portfolio Template (Canva)',
          '100+ Video Aesthetic HD (Boleh Dijual)',
          '3.000+ Footage Reels Travel (Boleh Dijual)',
          'Ratusan Ide Produk Digital',
          'Rahasia Ubah Konten Jadi Penghasilan',
          '90 Hari Ide Konten Sosmed',
          'Strategi Reels Viral'
        ],
        en: [
          'Creator Portfolio Template (Canva)',
          '100+ Aesthetic HD Videos (Resellable)',
          '3,000+ Travel Reels Footages (Resellable)',
          'Hundreds of Digital Product Ideas',
          'Secret to Monetizing Content',
          '90-Day Social Media Content Ideas',
          'Viral Reels Strategy'
        ]
      },
      price: 129000,
      oldPrice: 275000,
      url: LYNK_URL
    },
    {
      id: 'traveller',
      category: 'wfa',
      theme: 'c1',
      coverImg: 'assets/bundle (2).webp',
      tag: { id: 'Terlaris', en: 'Best Seller' },
      name: { id: 'Bundle Traveller', en: 'Bundle Traveller' },
      items: {
        id: [
          'Rahasia WFA Keliling Dunia',
          '40+ List Travel Opportunities',
          'TOP 100+ Kerja WFA',
          'Travel dan Work Database (111+ Program)'
        ],
        en: [
          'Secrets to Working While Traveling',
          '40+ List of Travel Opportunities',
          'TOP 100+ WFA Opportunities',
          'Travel and Work Database (111+ Programs)'
        ]
      },
      price: 59000,
      oldPrice: 94500,
      url: LYNK_URL
    },
    {
      id: 'ai-assistant',
      category: 'ai',
      theme: 'c2',
      coverImg: 'assets/bundle (1).webp',
      tag: { id: 'AI Tools', en: 'AI Tools' },
      name: { id: 'Bundle AI Assistant', en: 'Bundle AI Assistant' },
      items: {
        id: [
          'Content Auto Pilot (Asisten Ide Konten AI)',
          'F.I.N.A (Asisten Catat Keuangan via WA)'
        ],
        en: [
          'Content Auto Pilot (AI Content Idea Assistant)',
          'F.I.N.A (WhatsApp Finance Tracker Assistant)'
        ]
      },
      price: 99000,
      oldPrice: 134000,
      url: LYNK_URL
    },
    {
      id: 'manifesting',
      category: 'manifesting',
      theme: 'c5',
      coverImg: 'assets/bundle (3).webp',
      tag: { id: 'Favorit', en: 'Favorite' },
      name: { id: 'Manifesting Jalur Langit', en: 'Manifesting Jalur Langit' },
      items: {
        id: [
          'Proposal Rahasia Jalur Langit',
          'Habit Tracker Full Version (Mood, Tidur, Minum)',
          'Project Challenge 40 Hari Kerja WFA',
          'Habit Tracker Jalur Langit Full Version'
        ],
        en: [
          'Jalur Langit Secret Proposal',
          'Habit Tracker Full Version (Mood, Sleep, Hydration)',
          '40-Day WFA Work Challenge Project',
          'Jalur Langit Habit Tracker (Full Version)'
        ]
      },
      price: 89000,
      oldPrice: 158200,
      url: LYNK_URL
    }
  ];

  const TOOLKIT_ITEMS = [
    {
      title: '✈️ Creator Portfolio Template',
      subtitle: {
        id: 'Template portofolio profesional siap pakai untuk kreator dan freelancer.',
        en: 'Ready-to-use professional portfolio template for creators and freelancers.'
      },
      badge: 'Personal Use',
      oldPrice: 150000,
      price: 39000,
      thumb: 'https://cdn.lynkid.my.id/products/06-10-2026/1791290014128_4374374.webp',
      url: 'https://lynk.id/febbyanggun/9qmm13mwxk8d'
    },
    {
      title: '3000+ Footage Reels Exclusive Travel',
      subtitle: {
        id: 'Koleksi ribuan footage travel estetik siap edit dan boleh dijual kembali.',
        en: 'Curated collection of aesthetic travel footage ready to edit and resell.'
      },
      badge: 'PLR License',
      oldPrice: 250000,
      price: 29000,
      thumb: 'https://cdn.lynkid.my.id/products/25-04-2026/1777108635382_4428003.webp',
      url: 'https://lynk.id/febbyanggun/o6ndleq3rorv/checkout'
    },
    {
      title: 'F.I.N.A - Finansial Assistant Sekolah WFA',
      subtitle: {
        id: 'FINA Personal Version, asisten pintar pencatat keuangan harian via WA.',
        en: 'FINA Personal Version, your smart daily expense tracker assistant via WhatsApp.'
      },
      badge: 'Personal Version',
      oldPrice: 800000,
      price: 79000,
      thumb: 'https://cdn.lynkid.my.id/products/31-01-2026/1769843490766_7935448.webp',
      url: 'https://lynk.id/febbyanggun/6qn2d0pmpp38'
    },
    {
      title: 'CONTENT AUTO PILOT by Sekolah WFA',
      subtitle: {
        id: 'Bantu merencanakan dan menyusun ide konten sosial media lebih efisien.',
        en: 'Plan and organize your social media content ideas way more efficiently.'
      },
      badge: 'Personal Use',
      oldPrice: 500000,
      price: 55000,
      thumb: 'https://cdn.lynkid.my.id/products/21-12-2025/1766313946270_2543009.webp',
      url: 'https://lynk.id/febbyanggun/Gxz5rZb'
    }
  ];

  const CTA_CIRCLE_ARROW_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7" /><path d="M7 7h10v10" /></svg>';
  const CTA_CIRCLE_ARROW_SM_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7" /><path d="M7 7h10v10" /></svg>';

  const toolkitGrid = document.getElementById('toolkit-grid');
  function renderToolkit() {
    if (!toolkitGrid) return;
    const lang = currentLang === 'en' ? 'en' : 'id';
    const ctaLabel = (translations[lang] && translations[lang].add_to_cart) || 'Dapatkan Akses';
    toolkitGrid.innerHTML = TOOLKIT_ITEMS.map((t) => `
      <article class="toolkit-card reveal-up">
        <div class="toolkit-thumb">
          <img src="${t.thumb}" alt="${t.title}" loading="lazy">
          <span class="toolkit-license-badge">${t.badge}</span>
        </div>
        <div class="toolkit-body">
          <h3 class="toolkit-title">${t.title}</h3>
          <p class="toolkit-subtitle">${t.subtitle[lang]}</p>
          <div class="toolkit-foot">
            <div class="toolkit-prices">
              <s class="price-old">${rp(t.oldPrice)}</s>
              <span class="price-current">${rp(t.price)}</span>
            </div>
            <a href="${t.url}" target="_blank" rel="noopener noreferrer" class="btn btn-toolkit-buy">
              <span>${ctaLabel}</span>
              <span class="cta-circle-icon cta-circle-icon--green cta-circle-icon--sm" aria-hidden="true">${CTA_CIRCLE_ARROW_SM_SVG}</span>
            </a>
          </div>
        </div>
      </article>
    `).join('');
  }

  let activeProductFilter = 'all';
  const productsGrid = document.getElementById('products-grid');

  function renderProducts(filterKey) {
    if (!productsGrid) return;
    activeProductFilter = filterKey || activeProductFilter;
    const lang = currentLang === 'en' ? 'en' : 'id';
    const ctaLabel = translations[lang].add_to_cart;

    const visible = products.filter((item) => {
      if (activeProductFilter === 'all') return true;
      if (activeProductFilter === 'ai-manifesting') {
        return item.category === 'ai' || item.category === 'manifesting';
      }
      return item.category === activeProductFilter;
    });

    productsGrid.innerHTML = visible
      .map((item) => {
        const tag = item.tag[lang];
        const title = item.name[lang];
        const highlights = item.items[lang].map((line) => `<span class="prod-pill"><span class="prod-icon">✦</span><span>${escapeHtml(line)}</span></span>`).join('');
        return `
          <article class="product-card">
            <div class="book-stage">
              <span class="book-badge">${tag}</span>
              <img src="${item.coverImg}" alt="${title}" class="bundle-mockup-img" loading="lazy">
            </div>
            <div class="product-card-body">
              <h3 class="product-card-title">${title}</h3>
              <div class="product-highlights">${highlights}</div>
              <div class="product-price-row">
                <span class="price-current">${rp(item.price)}</span>
                <s class="price-old">${rp(item.oldPrice)}</s>
              </div>
              <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn btn-full btn-product-buy">
                <span>${ctaLabel}</span>
                <span class="cta-circle-icon cta-circle-icon--yellow" aria-hidden="true">${CTA_CIRCLE_ARROW_SVG}</span>
              </a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  document.querySelectorAll('#product-filters .filter-pill').forEach(function (pill) {
    pill.addEventListener('click', function () {
      document.querySelectorAll('#product-filters .filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderProducts(pill.getAttribute('data-filter') || 'all');
    });
  });

  // ==========================================================================
  // 4. TESTIMONIALS (PORTED FROM SEKOLAHWFA - CURVED SMILE CAROUSEL, 2.5S AUTO)
  // ==========================================================================
  const TESTIMONIALS = [
    {
      id: 1,
      name: 'Ibun Aif',
      handle: '@aifarifah',
      avatar: 'assets/testi/avatar-aif.webp',
      image: 'assets/testi/profileig-aif.webp',
      text: "Duh gimana ya, seneng banget rasanya. Dulu tuh aku cuma bisa bikin konten, tapi gak ngerti gimana cara monetize dengan bener. Nah Sekolah WFA ini ngajarin semua hal itu—dari strategi, eksekusi, sampe cara dapetin penghasilan dari mana aja. Dan yang paling aku suka, mereka ngajarin dengan cara yang fun, gak boring. Mentor-mentornya juga asik, bisa diajak diskusi kapan aja. Pokoknya materinya daging semua deh!",
      textEn: 'I feel so grateful! I used to only know how to make content without knowing how to properly monetize it. Sekolah WFA taught me everything from strategy and execution to earning income from anywhere. Best of all, the lessons are super fun, never boring, and the mentors are always approachable!'
    },
    {
      id: 2,
      name: 'Raden Anggie',
      handle: '@radengie',
      avatar: 'assets/testi/avatar-anggie.webp',
      image: 'assets/testi/profileig-anggie.webp',
      text: "Awalnya sih agak ragu ya, namanya juga modal nekat, apalagi sebelumnya aku pernah ikut kelas gini zonkk banget! Tapi pas udah masuk, wahhh ternyata beneran berkualitas. Sistemnya rapi, step by step jelas. Dan yang bikin kaget, dalam waktu sebulan aja aku udah dapet 10 juta pertama ku! Gak nyangka secepatnya itu. Sekarang income aku lebih stabil, dan yang paling penting, aku happy karena bisa atur waktu sendiri. Thank God mempertemukan ku dengan Sekolah WFA!",
      textEn: 'I was skeptical at first after disappointing classes elsewhere, but the step-by-step system here was genuinely high quality. To my surprise, within just one month I hit my first 10 million IDR milestone and now have flexible control over my own schedule!'
    },
    {
      id: 3,
      name: 'Asran Shady',
      handle: '@gashady',
      avatar: 'assets/testi/avatar-asran.webp',
      image: 'assets/testi/profileig-asran.webp',
      text: "Sebagai orang yang pekerjaannya mobile, saya butuh skill yang bisa mendukung fleksibilitas itu. Sekolah WFA memberikan perspektif baru tentang bagaimana saya bisa diversifikasi pekerjaan tanpa meninggalkan passion saya di dunia jurnalistik. Kurikulumnya applicable, dan saya bisa langsung praktek. Kalau ditanya worth it atau tidak, jawabannya absolutely worth it.",
      textEn: 'Working on the move means I need skills that support true flexibility. Sekolah WFA gave me a fresh perspective on diversifying my income without leaving my passion for journalism. Everything is practical and immediately actionable, absolutely worth it.'
    },
    {
      id: 4,
      name: 'Clara',
      handle: '@ceritadigitalclara',
      avatar: 'assets/testi/avatar-clara.webp',
      image: 'assets/testi/profileig-clara.webp',
      text: "Guys, jujur sebenernya aku tuh udah mulai nyemplung, tapi sempet stuck dan ragu banget buat lanjut karena ngerasa super newbie di dunia digital. Tapi untungnya setelah belajar di Sekolah WFA, akar permasalahanku bener-bener dibedah tuntas! Akhirnya aku bisa lepas dari mental block, dan sekarang malah jadi makin pede buat action. Ternyata kuncinya bukan cuma di skill, tapi di pola pikir yang bener. Thanks banget ilmunya!",
      textEn: 'Honestly, I had tried jumping in before but felt stuck and full of doubt as a total beginner. After learning at Sekolah WFA, every root issue was unpacked clearly. I finally broke through my mental block and feel confident taking action now!'
    },
    {
      id: 5,
      name: 'David Lo',
      handle: '@davidlo.fit',
      avatar: 'assets/testi/avatar-david.webp',
      image: 'assets/testi/profileig-david.webp',
      text: "Gue udah coba berbagai course online, tapi Sekolah WFA beda level sih. Mereka tuh praktis banget, langsung to the point. Gak pake basa-basi teori yang bikin ngantuk. Sekarang gue bisa dapetin income dari mana aja, meanwhile gue lagi workout di gym manapun yang gue mau. Life's good, man.",
      textEn: 'I have tried many online courses, and Sekolah WFA is on another level, straight to the point without dry theory. Now I earn income from anywhere while keeping my training routine wherever I go.'
    },
    {
      id: 6,
      name: 'Dimas Ramadhan',
      handle: '@dimasramadhan',
      avatar: 'assets/testi/avatar-dimas.webp',
      image: 'assets/testi/profileig-dimas.webp',
      text: "Jadi ceritanya gue kan udah lama banget jadi travel creator ya. Kira-kira udah ngerti semua lah. Eh pas ikut Sekolah WFA, ternyata banyak banget yang masih missing. Especially soal sistemnya. Mereka ngajarin hal-hal yang gak pernah kepikiran sama gue sebelumnya. Dan yang gue suka, kak Anggun itu humble, gak sok tau. Pokoknya recommended deh kalau lo serius.",
      textEn: 'Even after years as a travel creator, joining Sekolah WFA revealed how many systems I was still missing. They teach frameworks I had never thought of before, and Anggun is genuinely humble and down to earth. Highly recommended if you are serious.'
    },
    {
      id: 7,
      name: 'Sherly Fanny',
      handle: '@fannykondoh',
      avatar: 'assets/testi/avatar-fanny.webp',
      image: 'assets/testi/profileig-fanny.webp',
      text: "Pas gue lagi masa-masa berat dulu, gue sadar banget pentingnya punya kerjaan yang fleksibel. Dan WFA ini literally ngasih semua yang gue butuhin. Dari mulai skill sampai support system-nya. Gue nangis beberapa kali lho waktu belajar, bukan karena susah, tapi karena grateful aja akhirnya nemu tempat yang bener-bener understand our needs as digital workers.",
      textEn: 'During a tough season in my life, having flexible remote work meant everything. Sekolah WFA gave me both the practical skills and an incredible support system that truly understands digital workers.'
    },
    {
      id: 8,
      name: 'Fuad Rizal',
      handle: '@fuadekspor',
      avatar: 'assets/testi/avatar-fuad.webp',
      image: 'assets/testi/profileig-fuad.webp',
      text: "Kak, saya jujur ya. Awalnya mikir, lah ini kok kayak kursus-kursus online pada umumnya. Tapi ternyata beda jauh. Mereka tuh detail banget ngajarinnya, dan bisa disesuaikan sama industri kita. Saya kan di bidang ekspor, tradisional banget. Eh mereka bisa breakdown gimana cara digitalisasinya. Mantap pokoknya. Sekarang kerjaan saya jauh lebih ringan, bisnis makin lancar.",
      textEn: 'To be honest, I first thought it would be like any typical online course, but it was completely different. Coming from the traditional export industry, they broke down exactly how to digitalize my business. Now my workflow is lighter and smoother.'
    },
    {
      id: 9,
      name: 'Hana Puji',
      handle: '@hana.ph',
      avatar: 'assets/testi/avatar-hana.webp',
      image: 'assets/testi/profileig-hana.webp',
      text: "Gue tuh dari dulu pengen banget bisa kerja sambil traveling gitu kan. Nah, Sekolah WFA ini jawaban banget sih buat mimpi gue. Mereka ngajarin everything you need to know dari nol sampai bisa profit. Dan gak cuma ngajarin doang, tapi juga kasih insight tentang lifestyle-nya gimana. Now I'm living in Istanbul, working with clients from Indonesia, dan hidup gue so much better. Literally living the dream!",
      textEn: 'I always dreamed of working while traveling, and Sekolah WFA made that possible, teaching everything from zero to profitable plus the real nomad lifestyle. Now I live in Istanbul working with clients remotely. Literally living the dream!'
    },
    {
      id: 10,
      name: 'Kadafi Devayana',
      handle: '@kadafidevayana',
      avatar: 'assets/testi/avatar-kadafi.webp',
      image: 'assets/testi/profileig-kadafi.webp',
      text: "Sebagai seseorang yang udah berkecimpung di dunia personal branding cukup lama, aku bisa bilang Sekolah WFA punya kurikulum yang terstruktur. Mereka ngerti betul ekosistem digital yang sebenarnya. Bukan janji-janji muluk yang ngga masuk akal. Approach-nya strategic, actionable, dan yang paling penting, proven! Aku personally recommend untuk profesional yang ingin serius di bidang digital.",
      textEn: 'Having worked in personal branding for quite a while, I can say Sekolah WFA has a genuinely structured curriculum. They truly understand the digital ecosystem without empty hype. The approach is strategic, actionable, and proven. I personally recommend it for professionals serious about building in the digital space.'
    },
    {
      id: 11,
      name: 'Mia Aulia',
      handle: '@miaauliaa.p',
      avatar: 'assets/testi/avatar-mia.webp',
      image: 'assets/testi/profileig-mia.webp',
      text: "Komunitasnya aktif banget. Gak cuma belajar materinya doang, tapi juga bisa networking sama temen-temen se-visi dari berbagai macam background berbeda-beda yang kerjanya WFA, jadi ngebuka peluang kolaborasi yang aku butuhin banget selama ini.",
      textEn: 'The community is super active! Beyond the learning materials, you get to network with like-minded remote workers from all kinds of backgrounds, opening up real collaboration opportunities.'
    },
    {
      id: 12,
      name: 'Amanda Mindiw',
      handle: '@amanddanf',
      avatar: 'assets/testi/avatar-mindiw.webp',
      image: 'assets/testi/profileig-mindiw.webp',
      text: "Okay so. Aku kan udah kerja di beberapa agency, handle brand-brand gede juga. Kirain udah expert lah ya. Tapi pas ikut Sekolah WFA, Aku nyadar masih banyak yang bisa di-improve. Mereka tuh ngasih framework yang bikin kerjaan aku jauh lebih efisien. Plus, sekarang aku udah gak perlu stuck di kantor. Bisa kerja dari coffee shop, dari rumah, bahkan dari luar kota. Best decision ever sih ini.",
      textEn: 'After working at several agencies handling big brands, I thought I already knew it all. Joining Sekolah WFA showed me how much more efficient my workflow could be. Now I am no longer stuck in an office, and I can work from cafes, home, or out of town. Best decision ever!'
    },
    {
      id: 13,
      name: 'Uci Afterhours',
      handle: '@digital.afterhours',
      avatar: 'assets/testi/avatar-suci.webp',
      image: 'assets/testi/profileig-suci.webp',
      text: "Hai semuanya! Jadi aku tuh passionate banget soal empower perempuan di bidang digital. Dan Sekolah WFA ini align banget sama misi aku. Yang bikin seneng, mereka tuh gak elitist. Bahasa yang dipakai juga gampang dipahami, cocok banget buat pemula. Aku udah ajak temen-temen di komunitas aku, dan mereka pada excited semua. Thankful banget nemu tempat belajar yang supportive kayak gini!",
      textEn: 'I am passionate about empowering women in the digital space, and Sekolah WFA aligns so closely with that mission. Zero elitism, easy-to-follow language for beginners, and such a supportive community!'
    },
    {
      id: 14,
      name: 'Yetti Oktarina',
      handle: '@rinaprana',
      avatar: 'assets/testi/avatar-yetti.webp',
      image: 'assets/testi/profileig-yetti.webp',
      text: "Permisi ya, mau sharing dikit. Aku dari Lubuklinggau, kadang suka insecure juga sih karena jauh dari kota besar. Tapi sejak ikut Sekolah WFA, mindset aku berubah total. Ternyata lokasi tuh bukan penghalang. Materinya lengkap, bisa diakses kapan aja, dan mentor-mentornya baik-baik banget mau jawab pertanyaan. Sekarang aku udah berani ambil project dari klien luar daerah. Alhamdulillah banget deh pokoknya!",
      textEn: 'Living far from major cities used to make me feel insecure, but Sekolah WFA completely shifted my mindset. Location is never a barrier, and I now confidently take on projects from clients across different regions!'
    }
  ];

  const swfTrack = document.getElementById('swf-testi-track');
  const swfSlider = document.getElementById('swf-testi-slider');
  const swfPrevBtn = document.getElementById('swf-testi-prev');
  const swfNextBtn = document.getElementById('swf-testi-next');

  let swfActiveIndex = 2;
  let swfIsPaused = false;
  let swfIntervalId = null;

  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function getSwfOffset(index) {
    const total = TESTIMONIALS.length;
    let offset = index - swfActiveIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    return offset;
  }

  function buildSwfSlides() {
    if (!swfTrack) return;

    // Eagerly preload & decode all testimonial images so auto-sliding never flashes blank
    TESTIMONIALS.forEach((item) => {
      [item.image, item.avatar].forEach((src) => {
        const preImg = new Image();
        preImg.src = src;
        if (typeof preImg.decode === 'function') {
          preImg.decode().catch(() => { });
        }
      });
    });

    swfTrack.innerHTML = TESTIMONIALS.map((item, index) => `
      <div class="swf-testi-slide" data-index="${index}">
        <div class="swf-slide-active">
          <div class="swf-profile-stage">
            <img class="swf-profile-img" src="${item.image}" alt="Testimonial ${escapeHtml(item.name)}" width="500" height="420" loading="eager" decoding="sync">
          </div>
          <div class="swf-quote-box">
            <h3>${escapeHtml(item.name)}</h3>
            <p class="swf-quote-text"></p>
          </div>
        </div>
        <div class="swf-slide-inactive">
          <div class="swf-avatar-ring">
            <div class="swf-avatar-inner">
              <img src="${item.avatar}" alt="${escapeHtml(item.name)}" loading="eager" decoding="async">
            </div>
          </div>
          <div class="swf-name-pill">${escapeHtml(item.name)}</div>
        </div>
      </div>
    `).join('');

    swfTrack.querySelectorAll('.swf-testi-slide').forEach((slide) => {
      slide.addEventListener('click', function () {
        const idx = Number(slide.getAttribute('data-index'));
        const offset = getSwfOffset(idx);
        if (offset === -1) {
          handleSwfPrev();
        } else if (offset === 1) {
          handleSwfNext();
        } else if (offset !== 0) {
          swfActiveIndex = idx;
          updateSwfSlider();
        }
      });
    });
  }

  function syncSwfMobileHeight() {
    if (!swfSlider || !swfTrack) return;
    if (window.innerWidth >= 768) {
      swfSlider.style.height = '';
      return;
    }
    const activeBoxes = swfTrack.querySelectorAll('.swf-slide-active');
    let maxH = 0;
    activeBoxes.forEach((box) => {
      if (box.offsetHeight > maxH) maxH = box.offsetHeight;
    });
    if (maxH > 0) {
      swfSlider.style.height = (maxH + 80) + 'px';
    }
  }

  function updateSwfSlider() {
    if (!swfTrack) return;
    const lang = currentLang === 'en' ? 'en' : 'id';
    const vw = window.innerWidth;
    const isMobile = vw < 768;
    const isTablet = vw >= 768 && vw < 1024;
    const spacing = isMobile
      ? Math.min(132, Math.max(106, Math.round(vw * 0.34)))
      : isTablet
        ? Math.min(300, Math.max(245, Math.round(vw * 0.32)))
        : 340;
    const baseY = isMobile ? 68 : 250;

    const slides = swfTrack.querySelectorAll('.swf-testi-slide');
    slides.forEach((slide, index) => {
      const item = TESTIMONIALS[index];
      const offset = getSwfOffset(index);
      const isActive = offset === 0;

      let xExpr = `calc(-50% + ${offset * spacing}px)`;
      let y = 0;
      let scale = 1;
      let zIndex = 0;
      let opacity = 1;
      let pointerEvents = 'auto';

      if (isActive) {
        y = baseY;
        scale = 1;
        zIndex = 50;
        opacity = 1;
      } else if (Math.abs(offset) === 1) {
        y = isMobile ? 2 : baseY - 120;
        scale = isMobile ? 0.92 : (isTablet ? 0.85 : 0.95);
        zIndex = 40;
        opacity = 0.92;
      } else if (Math.abs(offset) === 2) {
        y = baseY - 200;
        scale = 0.75;
        zIndex = 30;
        opacity = (isMobile || isTablet) ? 0 : 0.7;
        if (isMobile || isTablet) pointerEvents = 'none';
      } else {
        xExpr = `calc(-50% + ${offset > 0 ? 1500 : -1500}px)`;
        y = baseY - 300;
        scale = 0;
        zIndex = 0;
        opacity = 0;
        pointerEvents = 'none';
      }

      slide.classList.toggle('is-active', isActive);
      slide.style.transform = `translate3d(${xExpr}, ${y}px, 0) scale(${scale})`;
      slide.style.zIndex = String(zIndex);
      slide.style.opacity = String(opacity);
      slide.style.pointerEvents = pointerEvents;

      const quoteEl = slide.querySelector('.swf-quote-text');
      if (quoteEl && item) {
        quoteEl.textContent = lang === 'en' && item.textEn ? item.textEn : item.text;
      }
    });

    if (swfPrevBtn) {
      swfPrevBtn.setAttribute('aria-label', lang === 'en' ? 'Previous Testimonial' : 'Testimoni Sebelumnya');
    }
    if (swfNextBtn) {
      swfNextBtn.setAttribute('aria-label', lang === 'en' ? 'Next Testimonial' : 'Testimoni Berikutnya');
    }

    syncSwfMobileHeight();
  }

  function handleSwfNext() {
    swfActiveIndex = (swfActiveIndex + 1) % TESTIMONIALS.length;
    updateSwfSlider();
  }

  function handleSwfPrev() {
    swfActiveIndex = (swfActiveIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    updateSwfSlider();
  }

  function startSwfAutoSlide() {
    stopSwfAutoSlide();
    if (swfIsPaused || !swfTrack) return;
    swfIntervalId = setInterval(handleSwfNext, 1500);
  }

  function stopSwfAutoSlide() {
    if (swfIntervalId) {
      clearInterval(swfIntervalId);
      swfIntervalId = null;
    }
  }

  function renderTestimonials() {
    if (!swfTrack) return;
    if (!swfTrack.children.length) {
      buildSwfSlides();
    }
    updateSwfSlider();
  }

  if (swfPrevBtn) {
    swfPrevBtn.addEventListener('click', function () {
      handleSwfPrev();
      startSwfAutoSlide();
    });
  }

  if (swfNextBtn) {
    swfNextBtn.addEventListener('click', function () {
      handleSwfNext();
      startSwfAutoSlide();
    });
  }

  if (swfSlider) {
    swfSlider.addEventListener('mouseenter', function () {
      swfIsPaused = true;
      stopSwfAutoSlide();
    });
    swfSlider.addEventListener('mouseleave', function () {
      swfIsPaused = false;
      startSwfAutoSlide();
    });
  }

  window.addEventListener('resize', function () {
    updateSwfSlider();
  });

  window.addEventListener('load', syncSwfMobileHeight);

  startSwfAutoSlide();

  // ==========================================================================
  // 5. APPLY LANGUAGE dan BIND SWITCHER
  // ==========================================================================
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('anggun_lang', lang);
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('.lang-switch').forEach(function (sw) {
      sw.setAttribute('data-active', lang);
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
    });

    const dict = translations[lang] || translations.id;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        if (dict[key].includes('<') && dict[key].includes('>')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    renderToolkit();
    renderProducts(activeProductFilter);
    renderTestimonials();
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang);
      }
    });
  });

  applyLanguage(currentLang);

  // ==========================================================================
  // 5. SCROLL PROGRESS, FLOATING BUTTON dan MOBILE DRAWER
  // ==========================================================================
  const progressBar = document.getElementById('reading-progress');
  const floatingBtn = document.getElementById('floating-scroll-top');
  const heroSection = document.getElementById('hero');
  const siteHeader = document.querySelector('.site-header');

  function onScrollUpdate() {
    const scrollY = window.scrollY || 0;
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 20);
    }
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0 && progressBar) {
      progressBar.style.width = `${(scrollY / totalHeight) * 100}%`;
    }
    if (floatingBtn && heroSection) {
      const rect = heroSection.getBoundingClientRect();
      floatingBtn.classList.toggle('is-visible', rect.bottom <= 80 || scrollY > 340);
    }
  }

  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', function () {
      mobileDrawer.classList.toggle('active');
    });
    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileDrawer.classList.remove('active');
      });
    });
  }

  floatingBtn?.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==========================================================================
  // 6. DESTINATION SEARCH, CHIPS dan MODAL
  // ==========================================================================
  const destSearchInput = document.getElementById('dest-search-box');
  const destSearchClear = document.getElementById('dest-search-clear');
  const destChips = document.querySelectorAll('.dest-chip');
  const destCards = document.querySelectorAll('.dest-card');

  function filterDestCards() {
    const activeChip = document.querySelector('.dest-chip.active')?.getAttribute('data-filter') || 'all';
    const query = (destSearchInput?.value || '').toLowerCase().trim();

    if (destSearchClear) {
      destSearchClear.style.display = query.length > 0 ? 'block' : 'none';
    }

    destCards.forEach(function (card) {
      const city = (card.getAttribute('data-city') || '').toLowerCase();
      const text = card.textContent.toLowerCase();
      const matchesChip = activeChip === 'all' || city.includes(activeChip);
      const matchesQuery = !query || text.includes(query);
      card.style.display = matchesChip && matchesQuery ? 'flex' : 'none';
    });
  }

  destChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      destChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      filterDestCards();
    });
  });

  destSearchInput?.addEventListener('input', filterDestCards);
  destSearchClear?.addEventListener('click', function () {
    if (destSearchInput) {
      destSearchInput.value = '';
      destSearchInput.focus();
      filterDestCards();
    }
  });

  const destinationData = {
    bali: {
      title: 'Bali',
      country: { id: 'Indonesia', en: 'Indonesia' },
      flag: 'https://flagcdn.com/w40/id.png',
      photo: 'assets/bali.webp',
      score: { id: '★ 8.5 / 10 Skor Nomad', en: '★ 8.5 / 10 Nomad Score' },
      cost: '$600 - $1,200 / mo',
      wifi: {
        id: '85+ Mbps · Cepat dan stabil di kafe serta coworking Canggu dan Ubud',
        en: '85+ Mbps · Super fast in Canggu and Ubud coworking spaces'
      },
      visa: {
        id: 'Mudah (B211A Visit Visa / Remote Worker E33G)',
        en: 'Easy (B211A Visit Visa / Remote Worker E33G)'
      },
      spots: {
        id: 'Kafe spesialis di Canggu, Ubud, Pererenan dan Uluwatu',
        en: 'Canggu, Ubud, Pererenan and Uluwatu specialty cafes'
      },
      tip: {
        id: 'Pilih tempat tinggal dekat Batu Bolong biar gampang cafe hopping, dan pastikan vila punya genset cadangan!',
        en: 'Stay near Batu Bolong for easy cafe hops, and choose a villa with verified generator backup for rainy days!'
      }
    },
    tokyo: {
      title: 'Tokyo',
      country: { id: 'Jepang', en: 'Japan' },
      flag: 'https://flagcdn.com/w40/jp.png',
      photo: 'assets/tokyo.webp',
      score: { id: '★ 9.0 / 10 Skor Nomad', en: '★ 9.0 / 10 Nomad Score' },
      cost: '$1,200 - $2,000 / mo',
      wifi: {
        id: '150+ Mbps · Fiber optic super cepat di mana aja',
        en: '150+ Mbps · Ultra high-speed fiber everywhere'
      },
      visa: {
        id: 'Digital Nomad Visa (6 Bulan) atau Bebas Visa / Turis 90 Hari',
        en: 'Digital Nomad Visa (6 Months) or 90-day Tourist'
      },
      spots: {
        id: 'Coworking space di Shibuya, kafe Daikanyama dan Kichijoji',
        en: 'Shibuya coworking spaces, Daikanyama and Kichijoji'
      },
      tip: {
        id: 'Kota paling aman dan transportasinya super tenang. Sewa Pocket Wi-Fi dan coba sensasi kerja di kissaten tradisional!',
        en: 'Tokyo’s safety and quiet transport are unmatched. Rent a Pocket Wi-Fi and explore work-friendly kissaten cafes!'
      }
    },
    vietnam: {
      title: 'Vietnam',
      country: { id: 'Asia Tenggara (Da Nang dan Hoi An)', en: 'Southeast Asia (Da Nang and Hoi An)' },
      flag: 'https://flagcdn.com/w40/vn.png',
      photo: 'assets/vietnam.jpg',
      score: { id: '★ 8.8 / 10 Skor Nomad', en: '★ 8.8 / 10 Nomad Score' },
      cost: '$550 - $1,000 / mo',
      wifi: {
        id: '100+ Mbps · Fiber dan Wi-Fi kencang di kafe kerja',
        en: '100+ Mbps · Fast fiber and cafe Wi-Fi everywhere'
      },
      visa: {
        id: 'E-Visa hingga 90 Hari atau Bebas Visa ASEAN 30 Hari',
        en: 'E-Visa up to 90 Days or 30-day Visa Exemption'
      },
      spots: {
        id: 'Kafe tepi pantai My Khe Da Nang, Hoi An dan District 1 Saigon',
        en: 'My Khe beachfront cafes in Da Nang, Hoi An and District 1 Saigon'
      },
      tip: {
        id: 'Sewa studio dekat Pantai My Khe di Da Nang dan nikmati budaya ngopi spesialti Vietnam sambil kerja fokus!',
        en: 'Stay near My Khe Beach in Da Nang and enjoy Vietnam’s specialty coffee culture for ultra-productive mornings!'
      }
    },
    'new zealand': {
      title: 'New Zealand',
      country: { id: 'Selandia Baru', en: 'New Zealand' },
      flag: 'https://flagcdn.com/w40/nz.png',
      photo: 'assets/new_zealand.webp',
      score: { id: '★ 9.0 / 10 Skor Nomad', en: '★ 9.0 / 10 Nomad Score' },
      cost: '$1,200 - $2,000 / mo',
      wifi: {
        id: '100+ Mbps · Jaringan fiber optic cepat nasional',
        en: '100+ Mbps · Fast nationwide fiber network'
      },
      visa: {
        id: 'Working Holiday Visa atau NZeTA Visitor Visa',
        en: 'Working Holiday Visa or NZeTA Visitor Visa'
      },
      spots: {
        id: 'Kafe pinggir Danau Wakatipu di Queenstown dan ruang kerja bersama di Auckland',
        en: 'Queenstown lakefront cafes and Auckland shared spaces'
      },
      tip: {
        id: 'Buat pecinta alam: kerja pagi sambil mandang Danau Wakatipu, lalu sorenya hiking santai atau main ski!',
        en: 'If you love nature, work early morning overlooking Lake Wakatipu, then spend afternoons hiking or skiing!'
      }
    }
  };

  const destModalBackdrop = document.getElementById('dest-modal-backdrop');
  function openDestModal(cityKey) {
    const data = destinationData[cityKey];
    if (!data || !destModalBackdrop) return;
    const lang = currentLang === 'en' ? 'en' : 'id';

    document.getElementById('dest-modal-img').src = data.photo;
    document.getElementById('dest-modal-score').textContent = data.score[lang];
    document.getElementById('dest-modal-title').textContent = data.title;
    document.getElementById('dest-modal-flag').src = data.flag;
    document.getElementById('dest-modal-country-name').textContent = data.country[lang];
    document.getElementById('dest-modal-cost').textContent = data.cost;
    document.getElementById('dest-modal-wifi').textContent = data.wifi[lang];
    document.getElementById('dest-modal-visa').textContent = data.visa[lang];
    document.getElementById('dest-modal-spots').textContent = data.spots[lang];
    document.getElementById('dest-modal-tip').textContent = data.tip[lang];

    destModalBackdrop.classList.add('active');
    destModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDestModal() {
    if (!destModalBackdrop) return;
    destModalBackdrop.classList.remove('active');
    destModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  destCards.forEach(function (card) {
    card.addEventListener('click', function () {
      const cityKey = card.getAttribute('data-city');
      if (cityKey) openDestModal(cityKey);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const cityKey = card.getAttribute('data-city');
        if (cityKey) openDestModal(cityKey);
      }
    });
  });

  document.getElementById('dest-modal-close')?.addEventListener('click', closeDestModal);
  document.getElementById('dest-modal-action-btn')?.addEventListener('click', closeDestModal);
  destModalBackdrop?.addEventListener('click', function (e) {
    if (e.target === destModalBackdrop) closeDestModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && destModalBackdrop?.classList.contains('active')) {
      closeDestModal();
    }
  });

  // ==========================================================================
  // 6b. WINTER TRIP CAROUSEL (SWIPE + ARROWS + DOTS, AUTO SLIDE 5S)
  // Any manual move restarts the 5s countdown, so auto never fires right after a swipe.
  // ==========================================================================
  const winterCarousel = document.getElementById('winter-carousel');
  if (winterCarousel) {
    const track = winterCarousel.querySelector('.trip-carousel-track');
    const slides = track.querySelectorAll('img');
    const prevBtn = winterCarousel.querySelector('.trip-carousel-arrow--prev');
    const nextBtn = winterCarousel.querySelector('.trip-carousel-arrow--next');
    const dotsWrap = winterCarousel.querySelector('.trip-carousel-dots');
    const AUTO_MS = 5000;
    let current = 0;
    let autoTimer = null;
    let inView = false;
    let holding = false;

    const dots = Array.from(slides).map(function (_, i) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'trip-carousel-dot';
      dot.setAttribute('aria-label', 'Slide ' + (i + 1) + ' dari ' + slides.length);
      dot.addEventListener('click', function () {
        goTo(i);
        restartAuto();
      });
      dotsWrap.appendChild(dot);
      return dot;
    });

    function render() {
      dots.forEach(function (dot, i) {
        dot.setAttribute('aria-current', i === current ? 'true' : 'false');
      });
      prevBtn.hidden = current === 0;
      nextBtn.hidden = current === slides.length - 1;
    }

    let scrolling = false;
    let scrollIdleTimer = null;

    function visibleIndex() {
      return Math.round(track.scrollLeft / track.clientWidth);
    }

    // While a scroll is animating, `current` holds the target; once idle, the real position wins
    function baseIndex() {
      return scrolling ? current : visibleIndex();
    }

    function goTo(i) {
      const target = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: target * track.clientWidth, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      current = target;
      render();
    }

    function stopAuto() {
      clearTimeout(autoTimer);
      autoTimer = null;
    }

    function restartAuto() {
      stopAuto();
      if (prefersReducedMotion || !inView || holding || document.hidden) return;
      autoTimer = setTimeout(function () {
        goTo((visibleIndex() + 1) % slides.length);
        restartAuto();
      }, AUTO_MS);
    }

    track.addEventListener('scroll', function () {
      scrolling = true;
      clearTimeout(scrollIdleTimer);
      scrollIdleTimer = setTimeout(function () {
        scrolling = false;
        const idx = visibleIndex();
        if (idx !== current) {
          current = idx;
          render();
        }
      }, 120);
    }, { passive: true });

    // Manual swipe / drag / wheel: pause while holding, restart countdown after
    function startHold() { holding = true; stopAuto(); }
    function endHold() { holding = false; restartAuto(); }
    track.addEventListener('touchstart', startHold, { passive: true });
    track.addEventListener('touchend', endHold);
    track.addEventListener('touchcancel', endHold);
    track.addEventListener('pointerdown', startHold);
    window.addEventListener('pointerup', function () { if (holding) endHold(); });
    track.addEventListener('wheel', restartAuto, { passive: true });

    prevBtn.addEventListener('click', function () { goTo(baseIndex() - 1); restartAuto(); });
    nextBtn.addEventListener('click', function () { goTo(baseIndex() + 1); restartAuto(); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(baseIndex() - 1); restartAuto(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(baseIndex() + 1); restartAuto(); }
    });

    window.addEventListener('resize', function () {
      track.scrollTo({ left: current * track.clientWidth, behavior: 'auto' });
    });

    // Only auto-slide while the carousel is on screen and the tab is visible
    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        restartAuto();
      }, { threshold: 0.35 }).observe(winterCarousel);
    } else {
      inView = true;
    }
    document.addEventListener('visibilitychange', restartAuto);

    render();
    restartAuto();
  }

  // ==========================================================================
  // 7. STORY REEL VIDEO PLAYER
  // ==========================================================================
  document.querySelectorAll('.story-video-card').forEach(function (card) {
    const video = card.querySelector('.story-video');
    const soundHint = card.querySelector('.story-sound-hint');
    if (!video) return;

    card.addEventListener('click', function (e) {
      if (e.target.closest('.ig-badge')) return;
      if (video.paused) {
        video.muted = false;
        video
          .play()
          .then(function () {
            card.classList.add('is-playing');
            if (soundHint) soundHint.textContent = '❚❚ Jeda';
          })
          .catch(function () {
            video.muted = true;
            video.play();
            card.classList.add('is-playing');
          });
      } else {
        video.pause();
        video.muted = true;
        card.classList.remove('is-playing');
        if (soundHint) soundHint.textContent = '▶ Putar';
      }
    });

    video.addEventListener('ended', function () {
      video.muted = true;
      card.classList.remove('is-playing');
      if (soundHint) soundHint.textContent = '▶ Putar';
    });
  });

  // ==========================================================================
  // 8. SOCIAL CYCLE dan SCROLL REVEAL
  // ==========================================================================
  const cycleFrames = [
    'assets/foto-anggun (1).webp',
    'assets/foto-anggun (2).webp',
    'assets/foto-anggun (3).webp'
  ];
  const cycleImgs = document.querySelectorAll('img[data-sm-cycle]');
  if (cycleImgs.length > 0 && !prefersReducedMotion) {
    let idx = 0;
    setInterval(function () {
      idx = (idx + 1) % cycleFrames.length;
      cycleImgs.forEach((img) => {
        img.src = cycleFrames[idx];
      });
    }, 3200);
  }

  const revealEls = document.querySelectorAll('.reveal-up');
  if (revealEls.length > 0) {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }
  }
});
