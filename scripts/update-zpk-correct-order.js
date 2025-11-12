const { supabaseAdmin } = require('../lib/supabase.ts');

async function updateZPKProject() {
  try {
    console.log('Updating ZPK project with correct order and captions from PDF...\n');

    // Text content from PDF
    const introTextHr = `Zagrebački plivački klub osnovan je 1934. godine. Do 1941. bio je vodeći klub u plivanju i vaterpolu u gradu Zagrebu, kada mijenja ime u Hrvatski plivački športski klub Zagreb koje nosi do prestanka rada 1945. godine. Grupa plivačkih stručnjaka 1993. godine osniva novi ZPK koji uz plivanje i vaterpolo obuhvaća i ogranke sinkroniziranog plivanja, skokova u vodu, osobe s invaliditetom i školu plivanja.

Članovi ZPKa nastupaju kao predstavnici kluba i kao članovi hrvatske plivačke reprezentacije na svim domaćim prvenstvima (Prvenstvu grada Zagreba, Regionalnom prvenstvu i Prvenstvu Hrvatske) i međunarodnim natjecanjima (Olimpijskim igrama, Svjetskim prvenstvima, Europskim prvenstvima, Mediteranskim igrama, međunarodnim mitinzima) gdje postižu zapažene rezultate.`;

    const introTextEn = `Zagreb Swimming Club was founded in 1934. Until 1941, it was the leading swimming and water polo club in Zagreb, when it changed its name to the Croatian Swimming Sports Club Zagreb, which it held until it ceased operations in 1945. A group of swimming experts founded the new ZPK in 1993, which, in addition to swimming and water polo, includes sections of synchronized swimming, diving, people with disabilities, and a swimming school.

Members of ZPK compete as representatives of the club and as members of the Croatian national swimming team at all domestic championships (Zagreb City Championship, Regional Championship, and Croatian Championship) and international competitions (Olympic Games, World Championships, European Championships, Mediterranean Games, international meets) where they achieve notable results.`;

    const redesignTextHr = `Redizajn vizualnog identiteta Zagrebačkog plivačkog kluba rezultat je potrebe za osvježenjem i modernizacijom prepoznatljivog brenda kluba koji ima dugu tradiciju i ponosno predstavlja plivačku scenu Zagreba. Cilj projekta bio je kreirati suvremeno, atraktivno i dinamično rješenje koje će najbolje prenijeti energiju, snagu i timski duh plivača, a istovremeno biti lako prepoznatljivo i primjenjivo na svim vrstama medija i promotivnih materijala.

Inspiraciju smo pronašli u karakterističnom stilu američkih sportskih klubova, gdje je naglasak na jasnim, snažnim i ekspresivnim simbolima, uz jake tipografske izraze. Novi logo bazira se na jednostavnom ali upečatljivom ZPK akronimu, koji je vizualno ujednačen i prilagođen digitalnim i print formatima, dok je zaštitni znak i maskota vidra – životinja koja simbolizira agilnost, snalažljivost i vitalnost u vodenom okruženju.`;

    const redesignTextEn = `The redesign of the Zagreb Swimming Club's visual identity was the result of the need to refresh and modernize the recognizable brand of a club with a long tradition that proudly represents Zagreb's swimming scene. The project's goal was to create a modern, attractive, and dynamic solution that best conveys the energy, strength, and team spirit of swimmers, while being easily recognizable and applicable to all types of media and promotional materials.

We found inspiration in the characteristic style of American sports clubs, where the emphasis is on clear, strong, and expressive symbols with powerful typographic expressions. The new logo is based on a simple but memorable ZPK acronym, which is visually unified and adapted for digital and print formats, while the protective mark and mascot is an otter – an animal that symbolizes agility, resourcefulness, and vitality in an aquatic environment.`;

    const mascotTextHr = `Maskota Zagrebačkog plivačkog kluba, vesela vidra u plivačkom kostimu, posebno je dizajnirana za komunikaciju s najmlađim članovima kluba i motivaciju djece koja tek započinju plivačku avanturu. Njezin razigrani izgled, osmijeh, plivačke naočale te medalja oko vrata lako privlače pažnju mališana, stvarajući prijateljsku i poticajnu atmosferu. Vidra kroz svoj pozitivan stav i gestikulaciju podignutih palčeva potiče djecu na veselje, samopouzdanje i upornost u učenju plivanja. Upravo ovakva maskota igra ključnu ulogu u kontinuiranom popunjavanju članstva novoupisanom djecom, što je klubu važno za dugoročan rast i razvoj. Kroz edukativne i promotivne materijale, vidra ostaje prepoznatljiv simbol pristupačnosti i zajedništva u Zagrebačkom plivačkom klubu.`;

    const mascotTextEn = `The Zagreb Swimming Club mascot, a cheerful otter in swimming attire, is specially designed for communication with the youngest club members and to motivate children who are just beginning their swimming adventure. Her playful appearance, smile, swimming goggles, and medal around her neck easily attract children's attention, creating a friendly and encouraging atmosphere. Through her positive attitude and thumbs-up gestures, the otter encourages children to be cheerful, confident, and persistent in learning to swim. Such a mascot plays a key role in continuously filling membership with newly enrolled children, which is important to the club for long-term growth and development. Through educational and promotional materials, the otter remains a recognizable symbol of accessibility and community in the Zagreb Swimming Club.`;

    const redesignMascotTextHr = `Redizajn maskote vidre, simbola Zagrebačkog plivačkog kluba, donio je potrebnu dosljednost i prepoznatljivost u vizualnoj komunikaciji kluba. Nova maskota rješava problem nekonzistentnosti u izgledu lika. Jasno definiran karakter, prijateljski izraz lica, sportsku opremu i razigrane detalje čine novu vidru univerzalno prepoznatljivim simbolom kluba, spremnim za korištenje na svim promotivnim, edukativnim i digitalnim kanalima. Ovim redizajnom postignuta je vizualna jasnoća, suvremenost i kontinuitet, što doprinosi jačanju klupskog identiteta i iskustvu svih članova – osobito najmlađih.`;

    const redesignMascotTextEn = `The redesign of the otter mascot, the symbol of the Zagreb Swimming Club, brought the necessary consistency and recognizability to the club's visual communication. The new mascot solves the problem of inconsistency in the character's appearance. A clearly defined character, friendly facial expression, sports equipment, and playful details make the new otter a universally recognizable symbol of the club, ready for use on all promotional, educational, and digital channels. This redesign achieved visual clarity, modernity, and continuity, contributing to strengthening the club identity and the experience of all members – especially the youngest.`;

    const applicationTextHr = `U sklopu redizajna vizualnog identiteta Zagrebačkog plivačkog kluba, razvijen je i implementiran sveobuhvatni sustav aplikacija koji osigurava konzistentnost i prepoznatljivost brenda na svim područjima. Osim estetski osvježenog logotipa i simbola vidre, novi identitet prenesen je na širok spektar promotivnih i reprezentativnih materijala.`;

    const applicationTextEn = `As part of the redesign of the Zagreb Swimming Club's visual identity, a comprehensive application system was developed and implemented to ensure brand consistency and recognizability in all areas. In addition to the aesthetically refreshed logo and otter symbol, the new identity has been transferred to a wide range of promotional and representative materials.`;

    const medalsTextHr = `Medalje za natjecanja Zagrebačkog plivačkog kluba (ZPK) dizajnirane su kao elegantna i prepoznatljiva trofejna nagrada u tri kategorije: brončana, srebrna i zlatna. Dizajn osigurava da medalje budu snažan vizualni simbol ZPK-a, koji odražava tradiciju i suvremenost klupske zajednice.`;

    const medalsTextEn = `Medals for Zagreb Swimming Club (ZPK) competitions are designed as an elegant and recognizable trophy award in three categories: bronze, silver, and gold. The design ensures that the medals are a strong visual symbol of ZPK, reflecting the tradition and modernity of the club community.`;

    // Content blocks in EXACT order from PDF with captions
    const contentBlocks = [
      // Page 2: Intro text
      {
        id: `block-${Date.now()}-1`,
        type: 'text',
        content: introTextEn,
        contentHr: introTextHr
      },

      // Page 3: Primary logo
      {
        id: `block-${Date.now()}-2`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_01.jpg',
        caption: 'Primary logo',
        captionHr: 'Primarni logo'
      },

      // Page 4: Redesign text
      {
        id: `block-${Date.now()}-3`,
        type: 'text',
        content: redesignTextEn,
        contentHr: redesignTextHr
      },

      // Page 5: Logo variations
      {
        id: `block-${Date.now()}-4`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_02.jpg',
        caption: 'Logo variations',
        captionHr: 'Varijacije logotipa'
      },

      // Page 6: Logo construction grid
      {
        id: `block-${Date.now()}-5`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_03.jpg',
        caption: 'Construction grid',
        captionHr: 'Konstruktivna mreža'
      },

      // Page 7: Logo applications on different backgrounds
      {
        id: `block-${Date.now()}-6`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_04.jpg',
        caption: 'Logo applications',
        captionHr: 'Primjena logotipa'
      },

      // Page 8: Color palette and typography
      {
        id: `block-${Date.now()}-7`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_06.jpg',
        caption: 'Color palette and typography',
        captionHr: 'Paleta boja i tipografija'
      },

      // Page 9: Mascot text
      {
        id: `block-${Date.now()}-8`,
        type: 'text',
        content: mascotTextEn,
        contentHr: mascotTextHr
      },

      // Page 10: Mascot variations
      {
        id: `block-${Date.now()}-9`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_08.jpg',
        caption: 'Mascot variations',
        captionHr: 'Varijacije maskote'
      },

      // Page 11: Mascot in context
      {
        id: `block-${Date.now()}-10`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_09.jpg',
        caption: 'Mascot applications',
        captionHr: 'Primjena maskote'
      },

      // Page 12: Redesign mascot text
      {
        id: `block-${Date.now()}-11`,
        type: 'text',
        content: redesignMascotTextEn,
        contentHr: redesignMascotTextHr
      },

      // Page 13: Application text
      {
        id: `block-${Date.now()}-12`,
        type: 'text',
        content: applicationTextEn,
        contentHr: applicationTextHr
      },

      // Page 14: Swimming pool photo
      {
        id: `block-${Date.now()}-13`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_foto_03.jpg'
      },

      // Page 15: Stationery set
      {
        id: `block-${Date.now()}-14`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_010.jpg',
        caption: 'Stationery design',
        captionHr: 'Dizajn papirnice'
      },

      // Page 16: Website design
      {
        id: `block-${Date.now()}-15`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_011.jpg',
        caption: 'Website design',
        captionHr: 'Dizajn web stranice'
      },

      // Page 17: Social media templates
      {
        id: `block-${Date.now()}-16`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_012.jpg',
        caption: 'Social media templates',
        captionHr: 'Predlošci za društvene mreže'
      },

      // Page 18: Medals text
      {
        id: `block-${Date.now()}-17`,
        type: 'text',
        content: medalsTextEn,
        contentHr: medalsTextHr
      },

      // Page 19: Medal designs
      {
        id: `block-${Date.now()}-18`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_014.jpg',
        caption: 'Competition medals',
        captionHr: 'Natjecateljske medalje'
      },

      // Page 20: Roll-up banners
      {
        id: `block-${Date.now()}-19`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_015.jpg',
        caption: 'Roll-up banners',
        captionHr: 'Roll-up banneri'
      },

      // Page 21: Swimming pool photo 2
      {
        id: `block-${Date.now()}-20`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_foto_09.jpg'
      },

      // Page 22: Merchandise
      {
        id: `block-${Date.now()}-21`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_viz_016.jpg',
        caption: 'Merchandise',
        captionHr: 'Prodajni artikli'
      },

      // Pages 23-26: Team photos (no captions in PDF)
      {
        id: `block-${Date.now()}-22`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_foto_14.jpg'
      },
      {
        id: `block-${Date.now()}-23`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_foto_15.jpg'
      },
      {
        id: `block-${Date.now()}-24`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_foto_16.jpg'
      },
      {
        id: `block-${Date.now()}-25`,
        type: 'image',
        content: '/projects/zpk/slike/zpk_web_foto_17.jpg'
      },
    ];

    const mediaImages = contentBlocks
      .filter(block => block.type === 'image')
      .map(block => block.content);

    // Find existing ZPK project
    const { data: existing } = await supabaseAdmin
      .from('Project')
      .select('id')
      .eq('slug', 'zagrebacki-plivacki-klub')
      .single();

    if (!existing) {
      console.error('❌ ZPK project not found!');
      return;
    }

    // Update with correct order and captions
    const { data, error } = await supabaseAdmin
      .from('Project')
      .update({
        contentBlocks: contentBlocks,
        media: mediaImages,
      })
      .eq('id', existing.id)
      .select()
      .single();

    if (error) {
      console.error('❌ Error:', error);
      return;
    }

    console.log('✅ ZPK project updated successfully with correct order and captions!');
    console.log('Total blocks:', contentBlocks.length);
    console.log('Image blocks:', contentBlocks.filter(b => b.type === 'image').length);
    console.log('Text blocks:', contentBlocks.filter(b => b.type === 'text').length);
    console.log('Images with captions:', contentBlocks.filter(b => b.type === 'image' && (b.caption || b.captionHr)).length);
    console.log('\n🔗 View at: http://localhost:3000/projects/zagrebacki-plivacki-klub');

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

updateZPKProject();
