const { supabaseAdmin } = require('../lib/supabase.ts');

async function createUnrestrictedProject() {
  try {
    console.log('Creating Unrestricted Climb project via Supabase...\n');

    // Text content from PDF - Croatian
    const introTextHr = `Pilot lovačkog aviona smatra se jednim od najcjenjenijih i najpoželjnijih zanimanja u svakom vojnom zrakoplovstvu. Selektivni procesi prihvaćaju samo elitu među svim potencijalnim kandidatima. Osoba koja ima izniman akademski uspjeh i psihofizičku spremu imat će veću šansu za odabir za obuku pilota. Od kandidata se također očekuje da pokažu snažne liderske i timske sposobnosti.

Unrestricted Climb je američka startup tvrtka koja objedinjuje želju pojedinaca za letenjem mlaznim avionima visokih performansi, bili oni piloti ili ne, i iskustvom pravih vojnih pilota. U Unrestricted Climb programu, kroz niz letova L-39 zrakoplovom i debriefinga koje vode gostujući bivši vojni piloti, sudionici uče kako brzo i uspješno prepoznati rješenja i primijeniti naučene lekcije. Sudionici otkrivaju kako debriefing jača timsku i organizacijsku kulturu te uče kako odmah uključiti debriefing u svoju svakodnevnu rutinu. A moguće je i samo, nakon pripreme, sjesti u stražnje sjedalo aviona i osjetiti The Need for Speed iskustvo letenja.`;

    // Text content from PDF - English
    const introTextEn = `Fighter pilot is considered as one of the most prestigious and desirable professions in any military air force. The selection process accepts only the elite among all potential candidates. A person with exceptional academic achievement and psychophysical conditioning will have a better chance of being chosen for pilot training. Candidates are also expected to demonstrate strong leadership and teamwork abilities.

Unrestricted Climb is an American startup company that combines individuals' desire for flying high-performance jet aircraft—whether they are pilots or not—with the experience of real military pilots. In the Unrestricted Climb program, through a series of L-39 jet flights and debriefings led by guest former military pilots, participants learn how to quickly and successfully identify solutions and apply learned lessons. Participants discover how debriefing strengthens team and organizational culture and learn how to immediately incorporate debriefing into their daily routines. It is also possible, after preparation, to sit in the rear seat of the aircraft and experience the Need for Speed sensation of flight.`;

    const logoTextHr = `Inspiraciju za Unrestricted Climb logo pronašli smo u dizajnu oznaka eskadrila svjetskih vojnih zrakoplovstava. To su najčešće oznake kružnog oblika prilagođene tisku ili strojnom vezu a zatim prišivanju ili pričvrščivanju čičkom na letačku odjeću pilota. Takav stil automatski asocira na adrenalinsko letenje vojni avionima visokih performansi. Termin Unrestricted Climb znači dozvolu za neograničeno uspinjanje odmah nakon polijetanja, pa je tako i prikazano na logotipu - silueta mlaznog zrakoplova u uspinjanju, s lijeve strane okružena zvjezdanim nebom, a s desne strane stiliziranom avionskom pistom. Zvijezde i linije ujedno podsjećaju na američku zastavu. Kružna forma posebno je pogodna za inkorporaciju dugačkog naziva tvrtke - Unrestricted Climb - koji se u prijedlozima dizajna u klasičnoj, horizontalnoj formi, pokazao izazovan za elegantnu izvedbu.`;

    const logoTextEn = `We found inspiration for the Unrestricted Climb logo in the design of squadron insignia of the world's air forces. These are most often round badges adapted for printing or machine embroidery, and then sewn or fastened with Velcro onto a pilot's flight gear. Such a style immediately evokes a sense of adrenalin-filled flying in high-performance military aircraft. The term Unrestricted Climb means clearance for unrestricted ascent immediately after takeoff, which is reflected in the logo—a silhouette of a jet aircraft climbing, on the left surrounded by a starlit sky, and on the right by a stylized runway. The stars and lines also evoke the American flag. The circular shape is especially suitable for incorporating the long company name—Unrestricted Climb—which in classic, horizontal form proved challenging for elegant execution.`;

    const creditsHr = `Dizajn: Davor Rukovanjski`;
    const creditsEn = `Design: Davor Rukovanjski`;

    // Content blocks in order from PDF (matching the visual layout shown)
    const contentBlocks = [
      { id: `block-1-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_01.jpg' },
      { id: `block-2-${Date.now()}`, type: 'text', content: introTextEn, contentHr: introTextHr },
      { id: `block-3-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_02.jpg' },
      { id: `block-4-${Date.now()}`, type: 'text', content: logoTextEn, contentHr: logoTextHr },
      { id: `block-5-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_03.jpg', caption: 'Logo variants.', captionHr: 'Varijante logotipa.' },
      { id: `block-6-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_04.jpg', caption: 'Flight insignia / simulation of embroidered patches.', captionHr: 'Letačke oznake / vizualizacija vezenih prišivnica.' },
      { id: `block-7-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_05.jpg', caption: 'Patches applied on a CWU-36P pilot jacket.', captionHr: 'Oznake aplicirane na CWU-36P pilotsku jaknu.' },
      { id: `block-8-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_06.jpg', caption: 'UC baseball caps.', captionHr: 'UC baseball kape.' },
      { id: `block-9-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_07.jpg', caption: 'UC t-shirts.', captionHr: 'UC majice.' },
      { id: `block-10-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_08.jpg', caption: 'HGU-55 pilot helmet marking design.', captionHr: 'Dizajn označavanja pilotske kacige HGU-55.' },
      { id: `block-11-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_09.jpg', caption: 'UC homepage.', captionHr: 'UC web stranica.' },
      { id: `block-12-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_10.jpg', caption: 'UC Facebook site.', captionHr: 'UC Facebook profil.' },
      { id: `block-13-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_11.jpg', caption: 'Aero L-39 Albatros jet-trainer livery design.', captionHr: 'Dizajn sheme bojanja i označavanja aviona Aero L-39 Albatros.' },
      { id: `block-14-${Date.now()}`, type: 'image', content: '/projects/unrestricted/slike/Unrectricted_Climb_viz_12.jpg', caption: 'Unrestricted Climb L-39 Albatros in-flight visualisation.', captionHr: 'Vizualizacija Unrestricted Climb L-39 Albatros.' },
      { id: `block-15-${Date.now()}`, type: 'text', content: creditsEn, contentHr: creditsHr },
    ];

    const mediaImages = contentBlocks
      .filter(block => block.type === 'image')
      .map(block => block.content);

    // Delete old one if exists
    await supabaseAdmin
      .from('Project')
      .delete()
      .eq('slug', 'unrestricted-climb');

    // Create new
    const { data, error } = await supabaseAdmin
      .from('Project')
      .insert([{
        title: 'Unrestricted Climb Inc.',
        titleHr: 'Unrestricted Climb Inc.',
        slug: 'unrestricted-climb',
        coverImage: '/projects/unrestricted/slike/Unrectricted_Climb_viz_01.jpg',
        media: mediaImages,
        contentBlocks: contentBlocks,
        category: 'Visual Identity',
        year: '2025',
        client: 'Unrestricted Climb Inc.',
        featured: true,
        archived: false,
        order: 3,
      }])
      .select()
      .single();

    if (error) {
      console.error('❌ Error:', error);
      return;
    }

    console.log('✅ Unrestricted Climb project created successfully via Supabase!');
    console.log('Project ID:', data.id);
    console.log('Slug:', data.slug);
    console.log('Content blocks:', contentBlocks.length);
    console.log('\n🔗 View at: http://localhost:3000/projects/unrestricted-climb');

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

createUnrestrictedProject();
