# Homepage content migration

The root page renders the approved Experimental Editorial design. The Phase 5 content and its proposed placements are recorded below for future use. The typed record in `src/content/home.ts` is available for a later integration.

Source checks on 18 November 2026 compared the published homepage with the local checkout of the old repository at commit `a9f318a69cde838334e67a2cbd36476d49786701`. [Previous homepage](https://www.soundsofmorocco.com/) · [Pinned homepage source](https://github.com/SalahKhadir/soundsofmorocco/blob/a9f318a69cde838334e67a2cbd36476d49786701/app/page.js)

| Destination | Original location | Editorial decision |
| --- | --- | --- |
| Cover | Hero descriptor and first mission paragraph | Condensed the description into two sentences identifying SOM as a Moroccan electronic music development non-profit and independent record label. Kept the approved v2 headline and interactive score. |
| Our identity | Mission, paragraphs two and three | Rephrased the aim of supporting emerging electronic and traditional artists. Retained inclusion, artistic identity and opportunities to collaborate. |
| What we do | Mission, paragraphs three and four | Grouped the published activities into six entries. Workshops sit with mentorship. The text names live events and record releases at programme level. |
| Culture meets sound | Mission, paragraphs three and four | Rephrased the connection between Moroccan and Amazigh traditions and contemporary electronic music. The credited historical photograph illustrates the instrument and place. |
| Partners | Homepage “Our Partners” strip and its three image alt labels | Recorded the source names Blend, Uzine and Kassita. Their supplied PNG files in `public/branding/Label Partners/` match the old repository images byte for byte. The content record qualifies the listing as historical. |
| Connect | Hero submission CTA and homepage social links | Kept the submission action and the published Instagram profile for collaboration enquiries. The old About CTA becomes an on-page identity link. |

The three marks come from the homepage selection. Other logos in the supplied partner and store directories do not establish additional homepage relationships. SOM still needs to confirm current status and any updated logo permissions. [Original partner files](https://github.com/SalahKhadir/soundsofmorocco/tree/a9f318a69cde838334e67a2cbd36476d49786701/public/images)

The footer displays the supplied `lblend.png`, `luzine_NOBG.png` and `kassita_NOBG.png` from `public/branding/Label Partners/`. The transparent L’Uzine and Kassetta files use dark artwork with limited contrast on SOM near black. The separate Label Store Partners directory contains platform and distribution artwork.

The footer uses the Instagram, YouTube and LinkedIn brand paths from the original homepage. [SVG source](https://github.com/SalahKhadir/soundsofmorocco/blob/a9f318a69cde838334e67a2cbd36476d49786701/app/page.js#L83-L100)

## Destinations

- The old hero links to `/submit`. Its absolute legacy URL returned HTTP 200 to a HEAD request. The form and intake process were outside this check. Before moving the domain to v2, retain a working route or replace this destination with SOM's confirmed submissions URL. [Original hero](https://github.com/SalahKhadir/soundsofmorocco/blob/a9f318a69cde838334e67a2cbd36476d49786701/app/components/ui/Hero.js) · [Submissions](https://www.soundsofmorocco.com/submit)
- The previous live homepage and its repository linked to the same SOM Instagram, YouTube and LinkedIn profiles. The content record includes Instagram for collaboration enquiries. These checks establish the published destinations. Inbox monitoring and account ownership require SOM confirmation. [Instagram](https://www.instagram.com/soundsofmorocco_/) · [YouTube](https://www.youtube.com/@Soundsofmoroccoo) · [LinkedIn](https://www.linkedin.com/company/soundsofmorocco/)
- The old repository contains a footer component with a general contact email. The live homepage did not expose that mail link. It is excluded pending confirmation.

## Imagery and exclusions

The existing WebP rendition of Ahron de Leeuw’s *Guimbri player, Marrakech* has a verified date of 13 January 2009 and a CC BY 2.0 licence. The visible caption identifies the historical image, creator, licence and web rendition. A first-party photo of SOM's own activities with publication rights and a caption remains outstanding. [Image record](https://commons.wikimedia.org/wiki/File:Guimbri_player,_Marrakech.jpg) · [Licence](https://creativecommons.org/licenses/by/2.0/)

The migration excludes the old roster, personal contacts, individual artist and release records, event listings, metrics, generic streaming links, and the old video and layout. The six activity headings describe SOM’s stated work. Upcoming dates, open residency places and particular releases require independent confirmation.
