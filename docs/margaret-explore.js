// The first-person narration adapts the cited pages. Lines marked quote are Gaskell's wording.
window.GATES_MARGARET = {
  scenes: [
    {
      id: 'M01', title: 'A Turn in the Garden', viewHeight: 'stand',
      chapter: 'Chapter V', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/5/', pages: 'Oxford p. 44',
      intro: [
        { speaker: 'narrator', text: 'I take Mother out into the garden. I have to tell her that Father is leaving the Church and that we are going to Milton.' }
      ],
      nextLabel: 'Leave for Milton',
      views: {
        forward: {
          art: 'm01-forward', alt: 'Mrs. Hale and the garden bench at Helstone',
          hotspots: [{
            id: 'm01-mother', label: 'Mother at the garden bench', rect: [0.31, 0.06, 0.37, 0.85], isKeyObject: true,
            firstClickText: [
              { speaker: 'margaret', text: 'Mamma! Papa is going to leave Helstone!', quote: true },
              { speaker: 'inner', text: 'She sits down and begins to cry. I sit beside her and draw her head against me.' }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'I think Mother should have heard this from Father.' }]
          }]
        },
        right: {
          art: 'm01-right', alt: 'A bee at a deep-belled flower in the parsonage garden',
          hotspots: [{
            id: 'm01-bee', label: 'The bell-shaped flowers', rect: [0.62, 0.08, 0.24, 0.55], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'A bee goes into a bell-shaped flower. I decide that when it comes out, I will tell Mother.' }],
            repeatClickText: [{ speaker: 'inner', text: 'I begin as the bee comes out of the flower.' }]
          }]
        },
        back: { art: 'm01-back', alt: 'The garden of the Helstone parsonage', hotspots: [] },
        left: {
          art: 'm01-left', alt: 'The open parsonage window leading into the garden',
          hotspots: [{
            id: 'm01-window', label: 'The open window', rect: [0.32, 0.13, 0.36, 0.67], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'I asked Mother to take just one turn with me. We came out through the open window.' }],
            repeatClickText: [{ speaker: 'inner', text: 'She was ready to go to the school when I asked her to walk with me.' }]
          }]
        }
      }
    },
    {
      id: 'M02', title: 'A City Under Smoke', viewHeight: 'sit',
      chapter: 'Chapter VII', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/7/', pages: 'Oxford pp. 58–60',
      intro: [{ speaker: 'narrator', text: 'Father and I have come from Heston to look for a house in Milton. We take a carriage from the station.' }],
      nextLabel: 'Go to the Hales’ drawing room',
      views: {
        forward: {
          art: 'm02-forward', alt: 'Milton’s factories and the lead-coloured cloud ahead',
          hotspots: [{
            id: 'm02-cloud', label: 'The cloud above the factories', rect: [0.21, 0.12, 0.57, 0.34], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'I expected rain. Then I see the factory chimneys giving off black smoke, and the haze makes sense.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Even before we reached Milton, I noticed the taste and smell of smoke.' }]
          }]
        },
        right: {
          art: 'm02-right', alt: 'Cotton wagons in the busy Milton street',
          hotspots: [{
            id: 'm02-wagons', label: 'The loaded wagons', rect: [0.23, 0.33, 0.58, 0.45], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'We keep stopping for loaded wagons. Some carry bags of raw cotton and others carry bales of woven calico.' }],
            repeatClickText: [{ speaker: 'inner', text: 'In London, the carts carried all kinds of goods. Here they all seem to carry cotton.' }]
          }]
        },
        back: { art: 'm02-back', alt: 'The street behind the carriage on the way from Milton station', hotspots: [] },
        left: {
          art: 'm02-left', alt: 'Long, straight rows of small brick houses',
          hotspots: [{
            id: 'm02-houses', label: 'Rows of brick houses', rect: [0.20, 0.27, 0.58, 0.48], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'The houses are small, all of brick, in long straight rows. A great factory stands above them.' }],
            repeatClickText: [{ speaker: 'inner', text: 'The factories are large and oblong, with many windows.' }]
          }]
        }
      }
    },
    {
      id: 'M03', title: 'The North and the South', viewHeight: 'sit',
      chapter: 'Chapter X', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/10/', pages: 'Oxford pp. 79–85',
      intro: [{ speaker: 'narrator', text: 'After tea I sit with Mother and my work. Father and Mr. Thornton are deep in conversation about a steam hammer.' }],
      nextLabel: 'Visit the Higginses',
      views: {
        forward: {
          art: 'm03-forward', alt: 'John Thornton in the Hales’ drawing room after tea',
          hotspots: [{
            id: 'm03-thornton', label: 'Mr. Thornton', rect: [0.3, 0.05, 0.42, 0.86], isKeyObject: true,
            firstClickText: [
              { speaker: 'margaret', text: 'You do not know the South, Mr. Thornton', quote: true },
              { speaker: 'thornton', text: 'And may I say you do not know the North?', quote: true },
              { speaker: 'inner', text: 'He says it gently. I fall silent, thinking of Hampshire.' }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'When he worked in a draper’s shop, his mother managed their expenses so he could save three of his fifteen shillings a week.' }]
          }]
        },
        right: {
          art: 'm03-right', alt: 'Mr. Hale during his after-tea conversation with Thornton',
          hotspots: [{
            id: 'm03-father', label: 'Father’s question about Homer', rect: [0.42, 0.03, 0.51, 0.91], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'Father says Thornton reads Homer eagerly. Thornton recalls learning it at school before he had to earn a living.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Thornton says he can enjoy Homer now his mother is comfortable.' }]
          }]
        },
        back: { art: 'm03-back', alt: 'Chintz curtains and books in the Hales’ modest drawing room', hotspots: [] },
        left: {
          art: 'm03-left', alt: 'The tea table in the Hales’ drawing room',
          hotspots: [{
            id: 'm03-tea', label: 'The tea table', rect: [0.27, 0.48, 0.46, 0.36], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'I handed Mr. Thornton his tea here. When the tea things were taken away, I went to sit beside Mother with my work.' }],
            repeatClickText: [{ speaker: 'inner', text: 'The old chintz curtains and chair covers have come with us from Helstone.' }]
          }]
        }
      }
    },
    {
      id: 'M04', title: 'What a Week Costs', viewHeight: 'sit',
      chapter: 'Chapter XIX', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/19/', pages: 'Oxford pp. 153–156',
      intro: [{ speaker: 'narrator', text: 'I come to see Bessy. John Boucher is at the fireplace, speaking to Nicholas Higgins. I sit down beside her.' }],
      nextLabel: 'Go to the Thorntons’ dinner',
      views: {
        forward: {
          art: 'm04-forward', alt: 'Boucher leaning on the high mantelpiece at the Higgins home',
          hotspots: [{
            id: 'm04-boucher', label: 'Boucher at the hearth', rect: [0.32, 0.01, 0.4, 0.9], isKeyObject: true,
            firstClickText: [
              { speaker: 'boucher', text: 'our lile Jack lying a-bed, too weak to cry', quote: true },
              { speaker: 'inner', text: 'When I come in, Boucher is leaning on the mantelpiece. He tells Higgins how Jack sobs for want of food.' }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'Nicholas said the masters would ask them back in a fortnight. Boucher says the time is nearly up.' }]
          }]
        },
        right: {
          art: 'm04-right', alt: 'Bessy Higgins rocking in her seat near Margaret',
          hotspots: [{
            id: 'm04-bessy', label: 'Bessy, sitting beside me', rect: [0.48, 0.03, 0.48, 0.9], isKeyObject: true,
            firstClickText: [
              { speaker: 'margaret', text: 'Don’t let them know it comes from any one but your father.', quote: true },
              { speaker: 'inner', text: 'The men have gone. I put what I can spare into Bessy’s hand.' }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'Bessy says her own family is pressed for money too. She tells me her father will see that the Bouchers have food.' }]
          }]
        },
        back: { art: 'm04-back', alt: 'The door to the Higgins home', hotspots: [] },
        left: {
          art: 'm04-left', alt: 'The teapot where Nicholas Higgins keeps his money',
          hotspots: [{
            id: 'm04-teapot', label: 'Nicholas’s teapot', rect: [0.5, 0.36, 0.3, 0.42], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'Nicholas searches the teapot for money to buy bread and milk for Jack. He asks Boucher to hold out one more week.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Nicholas believes the union can win and is ready to spend his own money on Jack today.' }]
          }]
        }
      }
    },
    {
      id: 'M05', title: 'Dinner at Marlborough Mills', viewHeight: 'sit',
      chapter: 'Chapter XX', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/20/', pages: 'Oxford pp. 160–164',
      intro: [{ speaker: 'narrator', text: 'The mill casts its shadow over the yard as we arrive. At dinner the guests talk about Milton’s trade.' }],
      nextLabel: 'Return to Mother',
      views: {
        forward: {
          art: 'm05-forward', alt: 'The plentiful dinner laid out at the Thorntons’ home',
          hotspots: [{
            id: 'm05-table', label: 'The dishes at dinner', rect: [0.19, 0.50, 0.62, 0.40], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'When we go down to dinner, the abundance seems oppressive. Half as much would have been enough.' }],
            repeatClickText: [{ speaker: 'inner', text: 'As we eat, I try to follow the Milton manufacturers’ discussion.' }]
          }]
        },
        right: {
          art: 'm05-right', alt: 'John Thornton speaking with his guests',
          hotspots: [{
            id: 'm05-thornton', label: 'Thornton among his guests', rect: [0.30, 0.17, 0.42, 0.68], isKeyObject: true,
            firstClickText: [
              { speaker: 'inner', text: 'When a dispute arises at dinner, the men turn to Thornton. His explanation persuades even those who disagreed.' },
              { speaker: 'thornton', text: 'A man is to me a higher and a completer being than a gentleman.', quote: true }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'The strike goes unmentioned during dinner. Later I catch fragments when the manufacturers speak to Thornton.' }]
          }]
        },
        back: { art: 'm05-back', alt: 'Yellow silk damask and a flowered carpet in the drawing room before dinner', hotspots: [] },
        left: {
          art: 'm05-left', alt: 'The mill yard visible from the Thorntons’ drawing room',
          hotspots: [{
            id: 'm05-yard', label: 'The mill yard below the window', rect: [0.26, 0.23, 0.47, 0.57], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'The folding gates are open for carriages. Mrs. Thornton tells us she takes pride in living so close to the source of her son’s wealth.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Mrs. Thornton says the mill is quiet because the hands have turned out on strike.' }]
          }]
        }
      }
    },
    {
      id: 'M06', title: 'An Errand for Mother', viewHeight: 'stand',
      chapter: 'Chapter XXI', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/21/', pages: 'Oxford pp. 171–173',
      intro: [{ speaker: 'narrator', text: 'The doctor hopes a water-bed will ease Mother’s discomfort. I walk to Marlborough Street to ask Mrs. Thornton for hers.' }],
      nextLabel: 'Cross the yard to the house',
      views: {
        forward: {
          art: 'm06-forward', alt: 'A small side entrance beside the great folding mill gates',
          hotspots: [{
            id: 'm06-side-door', label: 'The bell by the side entrance', rect: [0.36, 0.18, 0.49, 0.68], isKeyObject: true,
            firstClickText: [
              { speaker: 'inner', text: 'I wait for the porter to answer the bell at the small entrance beside the folding gates.' },
              { speaker: 'gatekeeper', text: 'It’s you, is it, ma’am?', quote: true }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'The porter lets me through cautiously and bolts the door behind me.' }]
          }]
        },
        right: { art: 'm06-right', alt: 'The high wall of Marlborough mill yard', hotspots: [] },
        back: {
          art: 'm06-back', alt: 'People gathering at the far end of Marlborough Street',
          hotspots: [{
            id: 'm06-street', label: 'The far end of the street', rect: [0.24, 0.31, 0.52, 0.43], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'A roar comes from far away. I see a wave of the crowd surge and pull back at the end of the street.' }],
            repeatClickText: [{ speaker: 'inner', text: 'I am thinking so much about Mother that I can hardly take in what the sound means.' }]
          }]
        },
        left: {
          art: 'm06-left', alt: 'Neighbours at the doors and windows of the narrow lanes',
          hotspots: [{
            id: 'm06-neighbours', label: 'Faces at the doors and windows', rect: [0.18, 0.19, 0.63, 0.49], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'People gather at doors and windows, all looking towards Marlborough Street. Some look furious and others afraid.' }],
            repeatClickText: [{ speaker: 'inner', text: 'I have grown used to the crowds in Milton. Today people stand talking and listening instead of going on their way.' }]
          }]
        }
      }
    },
    {
      id: 'M07', title: 'Inside the Drawing Room', viewHeight: 'sit',
      chapter: 'Chapter XXII', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/22/', pages: 'Oxford pp. 173–176',
      intro: [{ speaker: 'narrator', text: 'I sit in the Thorntons’ drawing room. The blinds filter the light. The distant sound swells and dies away.' }],
      nextLabel: 'Stand at the window',
      views: {
        forward: {
          art: 'm07-forward', alt: 'Half-open windows behind Venetian blinds',
          hotspots: [{
            id: 'm07-blinds', label: 'The Venetian blinds', rect: [0.25, 0.17, 0.50, 0.58], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'The windows are half open in the heat. In the mirrors, the grey and green light makes my face look pale.' }],
            repeatClickText: [{ speaker: 'inner', text: 'The furniture has been covered again since the dinner.' }]
          }]
        },
        right: {
          art: 'm07-right', alt: 'Fanny Thornton in the drawing room',
          hotspots: [{
            id: 'm07-fanny', label: 'Fanny Thornton', rect: [0.29, 0.05, 0.44, 0.87], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'Fanny tells me her brother has brought in workers from Ireland. They are sheltering in an upstairs room of the mill.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Fanny says some of the women are crying to go back. Her mother is seeing about their food.' }]
          }]
        },
        back: { art: 'm07-back', alt: 'The drawing-room door and covered furnishings', hotspots: [] },
        left: {
          art: 'm07-left', alt: 'Mrs. Thornton listening for the crowd outside',
          hotspots: [{
            id: 'm07-mrs-thornton', label: 'Mrs. Thornton listening', rect: [0.29, 0.04, 0.42, 0.88], isKeyObject: true,
            firstClickText: [
              { speaker: 'inner', text: 'I explain why Mother needs the water-bed. Mrs. Thornton is listening to the approaching crowd.' },
              { speaker: 'mrs-thornton', text: 'They’re at the gates!', quote: true }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'The wooden gates shake. Mrs. Thornton calls for Fanny to fetch her brother from the mill.' }]
          }]
        }
      }
    },
    {
      id: 'M08', title: 'When the Gates Fall', viewHeight: 'stand',
      chapter: 'Chapter XXII', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/22/', pages: 'Oxford pp. 175–178',
      intro: [{ speaker: 'narrator', text: 'I close the window and help Mrs. Thornton with hers. There is a pause, then the sound of wood yielding and the gates falling.' }],
      nextLabel: 'Go down to the steps',
      views: {
        forward: {
          art: 'm08-forward', alt: 'Boucher pressing towards the front of the crowd below the drawing-room window',
          hotspots: [{
            id: 'm08-boucher', label: 'Boucher through the window', rect: [0.31, 0.36, 0.37, 0.45], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'I recognise Boucher fighting his way to the front. I think of his starving children and the wages the men hoped to win.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Thornton has to ask me who Boucher is.' }]
          }]
        },
        right: {
          art: 'm08-right', alt: 'Thornton in the drawing room as Margaret urges him to go outside',
          hotspots: [{
            id: 'm08-thornton', label: 'Thornton beside the window', rect: [0.28, 0.03, 0.48, 0.9], isKeyObject: true,
            firstClickText: [
              { speaker: 'inner', text: 'Thornton has sent for soldiers. Then the crowd moves towards the mill door, with the Irish workers still inside.' },
              { speaker: 'margaret', text: 'Speak to your workmen as if they were human beings.', quote: true }
            ],
            repeatClickText: [{ speaker: 'thornton', text: 'I will go.', quote: true }]
          }]
        },
        back: {
          art: 'm08-back', alt: 'The way out of the drawing room towards the stairs',
          hotspots: [{
            id: 'm08-stairs', label: 'The way downstairs', rect: [0.30, 0.17, 0.41, 0.67], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'Thornton asks me to bar the front door behind him. When he has gone out, I fasten it and hurry back to the window.' }],
            repeatClickText: [{ speaker: 'inner', text: 'From above I see Thornton on the steps with his arms folded. Then I run down again.' }]
          }]
        },
        left: { art: 'm08-left', alt: 'The mill door and the crowd in the yard after the gates fall', hotspots: [] }
      }
    },
    {
      id: 'M09', title: 'Between Thornton and the Crowd', viewHeight: 'stand',
      chapter: 'Chapter XXII', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/22/', pages: 'Oxford pp. 177–180',
      intro: [{ speaker: 'narrator', text: 'I rush downstairs and lift the iron bar. I reach the steps, stand between Thornton and the crowd, and try to speak.' }],
      nextLabel: 'Continue to the shared climax',
      views: {
        forward: {
          art: 'm09-forward', alt: 'The crowd gathered in the mill yard in front of the house steps',
          hotspots: [{
            id: 'm09-crowd', label: 'The crowd in the yard', rect: [0.20, 0.27, 0.60, 0.52], isKeyObject: true,
            firstClickText: [
              { speaker: 'inner', text: 'For a moment the men waver. I try to tell them that the soldiers are coming and they can still leave peaceably.' },
              { speaker: 'margaret', text: 'For God’s sake! do not damage your cause by this violence.', quote: true }
            ],
            repeatClickText: [{ speaker: 'margaret', text: 'You do not know what you are doing.', quote: true }]
          }]
        },
        right: {
          art: 'm09-right', alt: 'John Thornton standing with folded arms on the house steps',
          hotspots: [{
            id: 'm09-thornton', label: 'Thornton on the steps', rect: [0.27, 0.02, 0.46, 0.88], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'When Thornton refuses the crowd’s demand to send the Irish workers away, the shouting starts again. I try to shield him.' }],
            repeatClickText: [{ speaker: 'margaret', text: 'You did not see what I saw.', quote: true }]
          }]
        },
        back: {
          art: 'm09-back', alt: 'The open front door behind the steps of Thornton’s home',
          hotspots: [{
            id: 'm09-door', label: 'The open front door', rect: [0.24, 0.08, 0.58, 0.77], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'I had fastened this door to protect his mother and sister. From the window I saw the danger and came back to open it.' }],
            repeatClickText: [{ speaker: 'inner', text: 'The house door is behind me. The crowd is out in the yard.' }]
          }]
        },
        left: { art: 'm09-left', alt: 'The edge of Thornton’s house and the mill yard from the steps', hotspots: [] }
      }
    }
  ]
};
