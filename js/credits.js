/**
 * Yakthung Pan • Credits, Contributors & Cultural Acknowledgments Engine
 * Showcases the dedicated team, voice artists, linguists, and community elders
 * who created and guided the Yakthung Pan application.
 * Fully localized in English (🇬🇧) and Nepali (🇳🇵).
 */

/**
 * Sponsors & Financial Contributors
 * Place sponsor portrait images in img/sponsors/ (e.g. img/sponsors/sponsor1.jpg)
 * and update name, role, amount, and photo path below.
 */
var SPONSORS_DATA = [
    {
        nameEn: 'Naresh Kumar Iwaram',
        nameNe: 'नरेश कुमार इवारम',
        roleEn: 'With heartfelt gratitude to Naresh Kumar Iwaram for helping build and keep Yakthung Pan free for everyone learning Phedape Limbu. Sewaro & Nogen!',
        roleNe: 'फेदापे याक्थुङ पान सबैका लागि निःशुल्क राख्न र निर्माणमा सहयोग पुर्‍याउनु भएकोमा नरेश कुमार इवारमज्यूलाई हार्दिक धन्यवाद तथा कृतज्ञता। सेवारो र नोगेंन्!',
        amount: '',
        photo: 'img/sponsor_placeholder.jpg',
        tierEn: 'Community Heritage Sponsor',
        tierNe: 'सामुदायिक सम्पदा प्रायोजक',
        featured: true
    }
];

function escapeCreditHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getSponsorFallbackAvatar(name) {
    const initials = String(name || 'YP')
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(w => w.charAt(0).toUpperCase())
        .join('') || 'YP';
    return `<div class="w-full h-full bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white font-black text-sm">${escapeCreditHtml(initials)}</div>`;
}

function renderOnboardingSponsors() {
    const container = document.getElementById('onboardingSponsorsGrid');
    if (!container) return;

    const isNe = (typeof currentLanguage !== 'undefined' && currentLanguage === 'ne');
    container.innerHTML = SPONSORS_DATA.map((sp) => {
        const name = isNe ? (sp.nameNe || sp.nameEn) : sp.nameEn;
        const role = isNe ? (sp.roleNe || sp.roleEn) : sp.roleEn;
        const tier = isNe ? (sp.tierNe || sp.tierEn) : (sp.tierEn || 'Sponsor');
        const initials = String(name || 'YP').trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0).toUpperCase()).join('') || 'YP';
        const amountBadge = sp.amount
            ? `<span class="px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-300 font-black text-[10px] shrink-0">${escapeCreditHtml(sp.amount)}</span>`
            : '';

        if (sp.featured) {
            return `
                <div class="p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-[#19233b] to-[#12192b] border border-amber-300/35 flex flex-col items-center text-center gap-3 shadow-xl cursor-pointer transition hover:border-amber-300/60" onclick="if (typeof openSponsorModal === 'function') openSponsorModal();">
                    <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 p-1 shadow-lg overflow-hidden shrink-0">
                        <div class="w-full h-full rounded-full overflow-hidden bg-[#0f172a] flex items-center justify-center">
                            <img src="${escapeCreditHtml(sp.photo || '')}" alt="${escapeCreditHtml(name)}" class="w-full h-full object-cover object-top" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                            <span style="display:none" class="w-full h-full items-center justify-center text-white font-black text-xl">${escapeCreditHtml(initials)}</span>
                        </div>
                    </div>
                    <div class="space-y-1.5">
                        <span class="inline-block px-3 py-0.5 rounded-full bg-amber-400/15 border border-amber-300/40 text-amber-300 text-[10px] font-black uppercase tracking-wider">${escapeCreditHtml(tier)}</span>
                        <h4 class="font-black text-lg sm:text-xl text-white">${escapeCreditHtml(name)}</h4>
                        <p class="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-sm mx-auto">${escapeCreditHtml(role)}</p>
                        <p class="text-[11px] font-bold text-sky-300 pt-1">${isNe ? 'पूर्ण प्रोफाइल हेर्न ट्याप गर्नुहोस् →' : 'Tap to view full sponsor profile →'}</p>
                    </div>
                </div>
            `;
        }

        return `
            <div class="p-3 rounded-2xl bg-[#151d30] border border-white/12 flex items-center gap-3 text-left transition hover:bg-[#1b253d]">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-700 border-2 border-amber-300/80 flex items-center justify-center overflow-hidden shrink-0 shadow-md relative">
                    <img src="${escapeCreditHtml(sp.photo || '')}" alt="${escapeCreditHtml(name)}" class="w-full h-full object-cover object-top" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <span style="display:none" class="w-full h-full items-center justify-center text-white font-black text-sm">${escapeCreditHtml(initials)}</span>
                </div>
                <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-2">
                        <h4 class="font-black text-xs sm:text-sm text-white truncate">${escapeCreditHtml(name)}</h4>
                        ${amountBadge}
                    </div>
                    <p class="text-[11px] text-slate-300 mt-0.5 leading-snug">${escapeCreditHtml(role)}</p>
                    <span class="inline-block mt-1 text-[9px] font-bold uppercase tracking-wider text-sky-300">${escapeCreditHtml(tier)}</span>
                </div>
            </div>
        `;
    }).join('');
}
if (typeof window !== 'undefined') {
    window.SPONSORS_DATA = SPONSORS_DATA;
    window.renderOnboardingSponsors = renderOnboardingSponsors;
}

var CREDITS_DATA = [
    {
        categoryKey: 'core_team',
        categoryEn: 'Core Project Vision',
        categoryNe: 'मूल परियोजना अवधारणा तथा नेतृत्व',
        members: [
            {
                nameEn: 'Swarnimhang Limbu',
                nameNe: 'स्वर्णिमहाङ लिम्बू',
                roleEn: 'Core Project Vision, Cultural Preservation & Creative Direction',
                roleNe: 'मूल परियोजना अवधारणा, भाषा संरक्षण तथा रचनात्मक नेतृत्व',
                avatar: '🌟',
                badgeEn: 'Core Vision',
                badgeNe: 'मूल अवधारणा'
            }
        ]
    },
    {
        categoryKey: 'media_partner',
        categoryEn: 'Media Partner',
        categoryNe: 'मिडिया पार्टनर',
        members: [
            {
                nameEn: 'Numaphung Media',
                nameNe: 'नुमाफुङ मिडिया',
                roleEn: 'Official Media, Video Production & Community Outreach',
                roleNe: 'आधिकारिक मिडिया, भिडियो उत्पादन तथा समुदाय प्रचारप्रसार',
                avatar: '🎬',
                badgeEn: 'Media',
                badgeNe: 'मिडिया'
            }
        ]
    },
    {
        categoryKey: 'linguistics_voice',
        categoryEn: 'Native Pronunciation & Phedape Voice Artists',
        categoryNe: 'मौलिक उच्चारण तथा फेदापे आवाज कलाकार',
        members: [
            {
                nameEn: 'Phedap Native Speakers & Elders',
                nameNe: 'फेदापे भाषी तथा स्थानीय अग्रजहरू',
                roleEn: 'Authentic Phedape Limbu Dialect Recordings & Oral Pronunciation',
                roleNe: 'मौलिक फेदापे याक्थुङ लवजको ध्वनि तथा वाचिक उच्चारण',
                avatar: '🎙️',
                badgeEn: 'Voice & Dialect',
                badgeNe: 'आवाज र लवज'
            },
            {
                nameEn: 'Community Voice Studio Contributors',
                nameNe: 'समुदाय आवाज स्टुडियो योगदानकर्ताहरू',
                roleEn: 'Crowdsourced Audio Recordings for Consonants, Vowels & Phrases',
                roleNe: 'स्वर, व्यञ्जन र गाउँले संवादका लागि समुदायबाट संकलित आवाज',
                avatar: '🔊',
                badgeEn: 'Contributors',
                badgeNe: 'सहयोगी'
            }
        ]
    },
    {
        categoryKey: 'script_research',
        categoryEn: 'Sirijonga Script & Orthography Masters',
        categoryNe: 'सिरीजङ्गा लिपि तथा व्याकरण अध्ययन',
        members: [
            {
                nameEn: 'Te-ongsi Sirijonga Thebe Heritage',
                nameNe: 'तेअङ्सी सिरीजङ्गा थेबे परम्परा',
                roleEn: 'Historical Sirijonga Sak-sak 25 Consonant & 9 Vowel Orthography',
                roleNe: 'ऐतिहासिक सिरीजङ्गा साक्-साक् २५ व्यञ्जन र ९ स्वर लिपि प्रणाली',
                avatar: '📜',
                badgeEn: 'Script Heritage',
                badgeNe: 'लिपि धरोहर'
            },
            {
                nameEn: 'Limbu Language Academicians & Teachers',
                nameNe: 'याक्थुङ भाषा शिक्षक तथा अध्येताहरू',
                roleEn: 'Saknam-sak (Matras), Kem-sak (Finals) & Naukhari Verification',
                roleNe: 'साक्नाम-सक् (मात्रा), केम्-सक् (वर्णान्त) तथा नौखरी प्रमाणीकरण',
                avatar: '📖',
                badgeEn: 'Linguistics',
                badgeNe: 'भाषाशास्त्र'
            }
        ]
    },
    {
        categoryKey: 'dev_design',
        categoryEn: 'Developer & Software Engineering',
        categoryNe: 'डेभलपर तथा सफ्टवेयर निर्माण',
        members: [
            {
                nameEn: 'Ningwahang Limbu',
                nameNe: 'निङ्वाहाङ लिम्बू',
                roleEn: 'Lead App Developer — Android APK, Sirijonga Keyboard, AI Tutor & Firebase Sync',
                roleNe: 'प्रमुख एप डेभलपर — एन्ड्रोइड ए.पी.के, सिरीजङ्गा किबोर्ड, ए.आई ट्युटर तथा फायरबेस सिङ्क',
                avatar: '💻',
                badgeEn: 'Developer',
                badgeNe: 'डेभलपर'
            }
        ]
    },
    {
        categoryKey: 'special_thanks',
        categoryEn: 'Special Acknowledgments & Cultural Communities',
        categoryNe: 'विशेष धन्यवाद तथा समुदाय',
        members: [
            {
                nameEn: 'Phedap (Tehrathum / Sankhuwasabha) Community',
                nameNe: 'फेदाप (तेह्रथुम / संखुवासभा) समुदाय',
                roleEn: 'Traditional Idioms, Village Phrases & Cultural Consultation',
                roleNe: 'मौलिक गाउँले संवाद, परम्परागत मुहावरा तथा सांस्कृतिक सल्लाह',
                avatar: '🏔️',
                badgeEn: 'Heritage',
                badgeNe: 'सांस्कृतिक थाक'
            },
            {
                nameEn: 'Google Fonts & Noto Sans Limbu Team',
                nameNe: 'गुगल फन्ट्स र नोटो सान्स लिम्बू टोली',
                roleEn: 'Open-source Unicode Sirijonga (Limbu) Typography',
                roleNe: 'खुला युनिकोड सिरीजङ्गा (लिम्बू) फन्ट संरचना',
                avatar: '🔤',
                badgeEn: 'Open Source',
                badgeNe: 'खुला स्रोत'
            }
        ]
    }
];

function openCreditsModal() {
    const modal = document.getElementById('creditsModal');
    if (!modal) return;
    renderCreditsModal();
    modal.classList.remove('hidden');
}

function closeCreditsModal() {
    const modal = document.getElementById('creditsModal');
    if (modal) modal.classList.add('hidden');
}

function renderCreditsModal() {
    const container = document.getElementById('creditsListContainer');
    if (!container) return;

    const isNe = (typeof currentLanguage !== 'undefined' && currentLanguage === 'ne');

    let html = '';

    if (Array.isArray(SPONSORS_DATA) && SPONSORS_DATA.length > 0) {
        const sponsorHeading = isNe ? 'प्रायोजक तथा आर्थिक सहयोगीहरू' : 'Sponsors & Financial Contributors';
        html += `
            <div class="space-y-2">
                <div class="flex items-center gap-2 border-b border-white/10 pb-1.5 pt-1">
                    <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                    <h3 class="font-extrabold text-xs text-amber-200 uppercase tracking-wide">${sponsorHeading}</h3>
                </div>
                <div class="grid grid-cols-1 gap-2">
        `;
        SPONSORS_DATA.forEach(sp => {
            const name = isNe ? (sp.nameNe || sp.nameEn) : sp.nameEn;
            const role = isNe ? (sp.roleNe || sp.roleEn) : sp.roleEn;
            const initials = String(name || 'YP').trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0).toUpperCase()).join('') || 'YP';
            html += `
                <div class="animate-card-in p-3 rounded-2xl bg-[#151d30] border border-amber-400/25 shadow-lg flex items-center gap-3 transition hover:border-amber-400/50">
                    <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-700 border border-amber-300/60 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                        <img src="${escapeCreditHtml(sp.photo || '')}" alt="${escapeCreditHtml(name)}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <span style="display:none" class="w-full h-full items-center justify-center text-white font-black text-xs">${escapeCreditHtml(initials)}</span>
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-1.5 mb-0.5">
                            <h4 class="font-extrabold text-xs text-white truncate">${escapeCreditHtml(name)}</h4>
                            <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 shrink-0">
                                ${escapeCreditHtml(sp.amount || '')}
                            </span>
                        </div>
                        <p class="text-[11px] text-slate-300 leading-snug">${escapeCreditHtml(role)}</p>
                    </div>
                </div>
            `;
        });
        html += `
                </div>
            </div>
        `;
    }

    CREDITS_DATA.forEach(section => {
        const title = isNe ? section.categoryNe : section.categoryEn;

        html += `
            <div class="space-y-2">
                <div class="flex items-center gap-2 border-b border-white/10 pb-1.5 pt-1">
                    <span class="w-2 h-2 rounded-full bg-indigo-400"></span>
                    <h3 class="font-extrabold text-xs text-sky-200 uppercase tracking-wide">${title}</h3>
                </div>
                <div class="grid grid-cols-1 gap-2">
        `;

        section.members.forEach(member => {
            const name = isNe ? member.nameNe : member.nameEn;
            const role = isNe ? member.roleNe : member.roleEn;
            const badge = isNe ? member.badgeNe : member.badgeEn;

            html += `
                <div class="animate-card-in p-3 rounded-2xl bg-[#151d30] border border-white/12 shadow-lg flex items-start gap-3 transition hover:border-indigo-400/50">
                    <div class="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-xl shrink-0 shadow-inner">
                        ${member.avatar}
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-1.5 mb-0.5">
                            <h4 class="font-extrabold text-xs text-white truncate">${name}</h4>
                            <span class="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 shrink-0">
                                ${badge}
                            </span>
                        </div>
                        <p class="text-[11px] text-slate-300 leading-snug">${role}</p>
                    </div>
                </div>
            `;
        });

        html += `
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}
