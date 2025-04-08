# Sequence for creating a presentation
## Signin
API: https://api.getalai.com/auth/v1/token?grant_type=password <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
```json
{
    "email": "your_email",
    "password": "your_password",
    "gotrue_meta_security": {}
}
```
Response:
```json
{
    "access_token": "eyJhbGciOiJIUzI1NiIsImtpZCI6IldweTRON29pb3ZueDNMTnEiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2VzY2hvdHRoamdsamJ4amVyY3puLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiJkZTJiMDE3Mi00NjcyLTRlNmUtYjQyZC0zMzI4NDg1NGZkODIiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzQzOTMxOTQzLCJpYXQiOjE3NDM5MjgzNDMsImVtYWlsIjoiaGlAMHhhamlua3lhLmluIiwicGhvbmUiOiIiLCJhcHBfbWV0YWRhdGEiOnsicHJvdmlkZXIiOiJlbWFpbCIsInByb3ZpZGVycyI6WyJlbWFpbCJdfSwidXNlcl9tZXRhZGF0YSI6eyJlbWFpbCI6ImhpQDB4YWppbmt5YS5pbiIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaG9uZV92ZXJpZmllZCI6ZmFsc2UsInN1YiI6ImRlMmIwMTcyLTQ2NzItNGU2ZS1iNDJkLTMzMjg0ODU0ZmQ4MiJ9LCJyb2xlIjoiYXV0aGVudGljYXRlZCIsImFhbCI6ImFhbDEiLCJhbXIiOlt7Im1ldGhvZCI6InBhc3N3b3JkIiwidGltZXN0YW1wIjoxNzQzOTI4MzQzfV0sInNlc3Npb25faWQiOiIzZTIwN2MyNS1jYjAwLTQ3MmYtOWM5ZS0wOWFlZWRkMGZlN2MiLCJpc19hbm9ueW1vdXMiOmZhbHNlfQ.jOfgJ3aqW5MJKps73RUQD0BuOJBRe2r9WJlN7UniM88",
    "token_type": "bearer",
    "expires_in": 3600,
    "expires_at": 1743931943,
    "refresh_token": "LmCZOFcHvcw9KbsjAa26Tg",
    "user": {
        "id": "de2b0172-4672-4e6e-b42d-33284854fd82",
        "aud": "authenticated",
        "role": "authenticated",
        "email": "chaudhiarminal1303@gmail.com",
        "email_confirmed_at": "2025-04-05T15:35:05.050762Z",
        "phone": "",
        "confirmation_sent_at": "2025-04-05T15:29:05.821911Z",
        "confirmed_at": "2025-04-05T15:35:05.050762Z",
        "last_sign_in_at": "2025-04-06T08:32:23.229067862Z",
        "app_metadata": {
            "provider": "email",
            "providers": [
                "email"
            ]
        },
        "user_metadata": {
            "email": "chaudhiarminal1303@gmail.com",
            "email_verified": true,
            "phone_verified": false,
            "sub": "de2b0172-4672-4e6e-b42d-33284854fd82"
        },
        "identities": [
            {
                "identity_id": "172e259e-79b7-46c2-9834-33b5087d5a15",
                "id": "de2b0172-4672-4e6e-b42d-33284854fd82",
                "user_id": "de2b0172-4672-4e6e-b42d-33284854fd82",
                "identity_data": {
                    "email": "chaudhiarminal1303@gmail.com",
                    "email_verified": true,
                    "phone_verified": false,
                    "sub": "de2b0172-4672-4e6e-b42d-33284854fd82"
                },
                "provider": "email",
                "last_sign_in_at": "2025-04-05T15:29:05.814335Z",
                "created_at": "2025-04-05T15:29:05.814384Z",
                "updated_at": "2025-04-05T15:29:05.814384Z",
                "email": "chaudhiarminal1303@gmail.com"
            }
        ],
        "created_at": "2025-04-05T15:29:05.809143Z",
        "updated_at": "2025-04-06T08:32:23.230936Z",
        "is_anonymous": false
    }
}
```

## Get available themes
API: https://alai-standalone-backend.getalai.com/get-themes <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
<br />
Body: 
```json
{
    "url_token": null
}
```
Response: <b>Refer to Postman</b>

## Hit create-new-presentation API
API: https://alai-standalone-backend.getalai.com/create-new-presentation <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
<br />

Body: 
```json
{
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "presentation_title": "Untitled Presentation",
    "create_first_slide": true,
    "theme_id": "a6bff6e5-3afc-4336-830b-fbc710081012",
    "default_color_set_id": 0
}
```
Response:
```json
{
    "id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "presentation_title": "Untitled Presentation",
    "slides": [
        {
            "id": "fdc95759-e469-4639-95cd-93464bdb926a",
            "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
            "slide_order": 0,
            "color_set_id": 0,
            "variants": [],
            "created_at": "2025-04-06T07:15:43.672211+00:00",
            "active_variant_id": null,
            "slide_outline": null,
            "slide_context": null,
            "slide_instructions": null,
            "presentation_context": null,
            "slide_status": "DEFAULT"
        }
    ],
    "created_at": "2025-04-06T07:15:43.636356+00:00",
    "has_calibrated_tone_and_verbosity": false,
    "theme_id": "a6bff6e5-3afc-4336-830b-fbc710081012",
    "default_color_set_id": 0
}
```

## Update presentation title
API: https://alai-standalone-backend.getalai.com/update-presentation-title <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
<br />

Body: 
```json
{
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "presentation_title": "The great presentation"
}
```
Response:
```json
{"presentation_title":"The great presentation"}
```

## Update presentation theme
API: https://alai-standalone-backend.getalai.com/update-presentation-theme <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
<br />

Body: 
```json
{
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "theme_id": "3109a90e-bbdf-4c6d-8c4e-51a687b5d8db"
}
```
Response:
```json
{
    "id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "presentation_title": "The great presentation",
    "slides": [
        {
            "id": "fdc95759-e469-4639-95cd-93464bdb926a",
            "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
            "slide_order": 0,
            "color_set_id": 0,
            "variants": [],
            "created_at": "2025-04-06T07:15:43.672211+00:00",
            "active_variant_id": null,
            "slide_outline": null,
            "slide_context": null,
            "slide_instructions": null,
            "presentation_context": null,
            "slide_status": "DEFAULT"
        }
    ],
    "created_at": "2025-04-06T07:15:43.636356+00:00",
    "has_calibrated_tone_and_verbosity": false,
    "theme_id": "3109a90e-bbdf-4c6d-8c4e-51a687b5d8db",
    "default_color_set_id": 0
}
```

## Get Presentation Questions
Method: GET
API: https://alai-standalone-backend.getalai.com/get-presentation-questions/1bf10b24-122f-4ed0-9d26-13f8d5959521 <br />
Response:
```json
[
    {
        "id": "32e43ae2-4179-456d-bde2-9706768e428d",
        "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
        "question_type": "PRESENTATION_GOAL",
        "answer": null,
        "created_at": "2025-04-06T07:15:43.720866+00:00"
    },
    {
        "id": "0dd73d7f-333f-4cf1-9cb7-e85b4bb61396",
        "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
        "question_type": "AUDIENCE_INFORMATION",
        "answer": null,
        "created_at": "2025-04-06T07:15:43.720866+00:00"
    },
    {
        "id": "eadea8b9-46f2-40d1-a641-17ba1c633792",
        "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
        "question_type": "AUDIENCE_CURRENT_KNOWLEDGE",
        "answer": null,
        "created_at": "2025-04-06T07:15:43.720866+00:00"
    }
]
```

## Generate Slides Outline
Websocket Request: wss://alai-standalone-backend.getalai.com/ws/generate-slides-outline <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
```json
{
    "auth_token": "eyJhbGciOiJIUzI1NiIsImtpZCI6IldweTRON29pb3ZueDNMTnEiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2VzY2hvdHRoamdsamJ4amVyY3puLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiJkZTJiMDE3Mi00NjcyLTRlNmUtYjQyZC0zMzI4NDg1NGZkODIiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzQzOTI1ODc5LCJpYXQiOjE3NDM5MjIyNzksImVtYWlsIjoiaGlAMHhhamlua3lhLmluIiwicGhvbmUiOiIiLCJhcHBfbWV0YWRhdGEiOnsicHJvdmlkZXIiOiJlbWFpbCIsInByb3ZpZGVycyI6WyJlbWFpbCJdfSwidXNlcl9tZXRhZGF0YSI6eyJlbWFpbCI6ImhpQDB4YWppbmt5YS5pbiIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaG9uZV92ZXJpZmllZCI6ZmFsc2UsInN1YiI6ImRlMmIwMTcyLTQ2NzItNGU2ZS1iNDJkLTMzMjg0ODU0ZmQ4MiJ9LCJyb2xlIjoiYXV0aGVudGljYXRlZCIsImFhbCI6ImFhbDEiLCJhbXIiOlt7Im1ldGhvZCI6InBhc3N3b3JkIiwidGltZXN0YW1wIjoxNzQzODcwODQzfV0sInNlc3Npb25faWQiOiJkY2Y3YWMxMy02YzIzLTRmOTMtODNiYS00MzljOWJlOGUwOWYiLCJpc19hbm9ueW1vdXMiOmZhbHNlfQ.b0MNLNMFkFrv_Rsbq3rreOmu-dkMmgSkb7MTw6jCtuc",
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "slide_order": 0,
    "raw_context": "🏎️ Formula 1 Racing – The Pinnacle of Motorsport\nFormula 1 (F1) is the highest class of international single-seater auto racing, governed by the Fédération Internationale de l'Automobile (FIA). It’s known for its speed, technology, drama, and a global fanbase that spans across continents.\n\n🏁 What is F1?\nFormula 1 is a series of Grand Prix races held on specially designed circuits or public roads across the world. These races take place in countries like Monaco, Italy, the UK, Japan, and the United States. The sport features constructors (teams) like Ferrari, Mercedes, Red Bull Racing, McLaren, and more, competing to become World Champions.\n\nEach season consists of:\n\nA Drivers' Championship (for individual drivers)\n\nA Constructors' Championship (for teams)\n\n🔧 The Cars\nF1 cars are technological marvels — lightweight, aerodynamic, and extremely fast (reaching speeds over 350 km/h or 220 mph). They are powered by hybrid turbocharged engines, and every part is optimized for performance, down to the millimeter.\n\nEach team designs its own car under strict regulations, pushing the limits of innovation in aerodynamics, engine efficiency, and safety.\n\n👨‍✈️ The Drivers\nF1 drivers are among the most skilled athletes in the world. It takes unmatched reflexes, precision, and mental focus to drive an F1 car. Legends like Michael Schumacher, Ayrton Senna, Lewis Hamilton, and Sebastian Vettel have all left their mark on the sport. Today, stars like Max Verstappen, Charles Leclerc, Lando Norris, and George Russell continue the legacy.\n\n🧠 Strategy and Teamwork\nAn F1 race isn’t just about driving fast. Teams use real-time data, pit strategies, tire choices, and weather predictions to gain an edge. The races often come down to split-second decisions, and behind every driver is a crew of engineers, strategists, and mechanics working together.\n\n📅 The Race Weekend\nEach race weekend includes:\n\nPractice Sessions – Drivers get used to the track.\n\nQualifying – Determines the starting grid.\n\nRace Day (Sunday) – 300+ kilometers of high-speed competition.\n\nPoints are awarded based on finishing position, and the driver and team with the most points at the end of the season are crowned World Champions.\n\n🌍 Global Impact\nFormula 1 is broadcast in over 180 countries, with millions of fans tuning in. It’s not just a sport — it’s a spectacle combining sport, engineering, entertainment, and cutting-edge technology.\n\nF1 has also been a driver of innovation, with many car safety and performance features first developed in F1 making their way to regular road cars.\n\n⚙️ Fun Fact\nF1 pit crews can change all four tires on a car in under 2 seconds.\n\nMonaco Grand Prix is considered the most glamorous race on the calendar.\n\nA modern F1 car can go from 0 to 100 km/h and back to 0 in about 4 seconds!",
    "presentation_instructions": "Create a visually engaging and informative presentation titled \"Formula 1 Racing – Speed, Strategy & Spectacle\".\n\n📊 Presentation Details:\n\nTotal slides: 10 to 12\n\nAudience: General public (ages 15+), not experts in F1\n\nTone: Exciting, educational, and accessible\n\nVisual style: Use dark backgrounds with red, white, and yellow accents to reflect the F1 aesthetic. Incorporate high-quality images of F1 cars, famous drivers, race tracks, pit crews, and iconic moments. Include icons for speed, trophies, tires, helmets, etc.\n\nFont: Sleek and modern (like F1 branding)\n\nAnimations: Smooth, subtle transitions — not too flashy\n\n📌 Slide Outline:\n\nTitle Slide – Title, subtitle, and an action image from a race\n\nWhat is Formula 1? – Brief intro to the sport and its global appeal\n\nHistory of F1 – Origins, evolution, and iconic moments\n\nThe Cars – Speed, tech specs, aerodynamics, and design\n\nThe Drivers – Skill, reflexes, and famous legends (e.g., Schumacher, Senna, Hamilton, Verstappen)\n\nThe Teams – Top constructors (Ferrari, Red Bull, Mercedes, McLaren)\n\nHow a Race Weekend Works – Practice, Qualifying, Race Day explained simply\n\nStrategy & Teamwork – Pit stops, tire choices, and data-driven decisions\n\nThe Global Calendar – Famous circuits and global reach (Monaco, Silverstone, Suzuka, etc.)\n\nF1 Fun Facts – Rapid-fire cool facts about speed, pit stops, and tech\n\nImpact & Innovation – F1’s influence on car tech and safety\n\nClosing Slide – Summary and a quote like “F1 is not just a race, it’s a battle of minds and machines.”",
    "slide_range": "2-5",
    "presentation_questions": [
        {
            "id": "32e43ae2-4179-456d-bde2-9706768e428d",
            "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
            "question_type": "PRESENTATION_GOAL",
            "answer": "To aware the students about F1",
            "created_at": "2025-04-06T07:15:43.720866+00:00"
        },
        {
            "id": "0dd73d7f-333f-4cf1-9cb7-e85b4bb61396",
            "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
            "question_type": "AUDIENCE_INFORMATION",
            "answer": "Students in school",
            "created_at": "2025-04-06T07:15:43.720866+00:00"
        },
        {
            "id": "eadea8b9-46f2-40d1-a641-17ba1c633792",
            "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
            "question_type": "AUDIENCE_CURRENT_KNOWLEDGE",
            "answer": "Just some basic knowledge",
            "created_at": "2025-04-06T07:15:43.720866+00:00"
        }
    ]
}
```

Response/Outline 1:
```json
{
    "heading": "Formula 1 Racing – Speed, Strategy & Spectacle",
    "slide_context": "- Title: Formula 1 Racing – Speed, Strategy & Spectacle\n- Subtitle: The Pinnacle of Motorsport\n- Include the author's name and the date.",
    "slide_instructions": "Use a title and author layout. Include an action image from a Formula 1 race as the background.",
    "images_on_slide": null
}
```

Response/Outline 2:
```json
{
    "heading": "What is Formula 1?",
    "slide_context": "- Formula 1 (F1) is the highest class of international single-seater auto racing, governed by the Fédération Internationale de l'Automobile (FIA).\n- Known for its speed, technology, drama, and a global fanbase spanning continents.\n- A series of Grand Prix races held on specially designed circuits or public roads worldwide.\n- Countries hosting races include Monaco, Italy, the UK, Japan, and the United States.\n- Features constructors (teams) like Ferrari, Mercedes, Red Bull Racing, McLaren, and more, competing to become World Champions.\n- Each season consists of:\n  - A Drivers' Championship (for individual drivers)\n  - A Constructors' Championship (for teams)",
    "slide_instructions": "Use a visually engaging layout with a dark background and red, white, and yellow accents. Include high-quality images of F1 cars and race tracks. Add icons for speed and trophies.",
    "images_on_slide": null
}
```

Response/Outline 3:
```json
{
    "heading": "The Cars",
    "slide_context": "- F1 cars are technological marvels:\n  - Lightweight, aerodynamic, and extremely fast (reaching speeds over 350 km/h or 220 mph).\n  - Powered by hybrid turbocharged engines.\n  - Every part is optimized for performance, down to the millimeter.\n- Each team designs its own car under strict regulations.\n- Innovation is pushed in areas like aerodynamics, engine efficiency, and safety.",
    "slide_instructions": "Use a layout that highlights the technical aspects of F1 cars. Include images of F1 cars and diagrams showcasing aerodynamics. Use icons for speed and technology.",
    "images_on_slide": null
}
```

Response/Outline 4:
```json
{
    "heading": "The Drivers",
    "slide_context": "- F1 drivers are among the most skilled athletes in the world.\n- It takes unmatched reflexes, precision, and mental focus to drive an F1 car.\n- Legendary drivers include:\n  - Michael Schumacher\n  - Ayrton Senna\n  - Lewis Hamilton\n  - Sebastian Vettel\n- Current stars include:\n  - Max Verstappen\n  - Charles Leclerc\n  - Lando Norris\n  - George Russell",
    "slide_instructions": "Use a layout that emphasizes the drivers' skills and achievements. Include images of legendary and current drivers. Add icons for helmets and trophies.",
    "images_on_slide": null
}
```

Response/Outline 5:
```json
{
    "heading": "F1 Fun Facts",
    "slide_context": "- F1 pit crews can change all four tires on a car in under 2 seconds.\n- The Monaco Grand Prix is considered the most glamorous race on the calendar.\n- A modern F1 car can go from 0 to 100 km/h and back to 0 in about 4 seconds.",
    "slide_instructions": "Use a fun and engaging layout with rapid-fire facts. Include images of pit crews, the Monaco Grand Prix, and F1 cars in action. Add icons for speed and tires.",
    "images_on_slide": null
}
```

## Upload Images
API: https://alai-standalone-backend.getalai.com/upload-images-for-slide-generation <br />
Method: POST <br />
FormData/Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
<b>files</b>: <i>binary data</i>
<b>files</b>: <i>binary data</i>
<b>files</b>: <i>binary data</i>
<b>upload_input</b>: <i>{"presentation_id":"1bf10b24-122f-4ed0-9d26-13f8d5959521"}</i>
Response:
```json
{
    "images": [
        {
            "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9",
            "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9"
        }
    ]
}
```

## Calibrate Tone
API: https://alai-standalone-backend.getalai.com/calibrate-tone <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
```json
{
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "original_text": "Formula 1: The Pinnacle of Motorsport\n\n• Global racing championship featuring teams like Ferrari, Mercedes, and Red Bull\n• Cars reach speeds over 350 km/h with hybrid turbocharged engines\n• Race weekends include practice sessions, qualifying, and Sunday's main event\n• Success depends on driver skill, advanced engineering, and team strategy\n• Broadcast in 180+ countries with innovations often adopted by consumer vehicles",
    "tone_type": "AUTHORITATIVE",
    "tone_instructions": null
}
```
Response:
```json
"Formula 1: The Pinnacle of Motorsport\n\n• Formula 1 definitively stands as the premier global racing championship, featuring elite teams including Ferrari, Mercedes, and Red Bull\n• Vehicles consistently achieve speeds exceeding 350 km/h, powered by state-of-the-art hybrid turbocharged engines\n• Race weekends follow a structured format with mandatory practice sessions, decisive qualifying rounds, and Sunday's culminating Grand Prix\n• Victory is determined by the precise combination of exceptional driver skill, cutting-edge engineering, and sophisticated team strategy\n• Formula 1 commands a global audience across 180+ countries, with its technological innovations regularly transitioning to consumer vehicles"
```

## Calibrate Verbosity
API: https://alai-standalone-backend.getalai.com/calibrate-verbosity <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
```json
{
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "original_text": "Formula 1: Engineering Excellence at 350 km/h\n\n• F1 represents the apex of motorsport technology, with cars capable of speeds exceeding 350 km/h through cutting-edge aerodynamics and hybrid turbocharged engines.\n• Each constructor designs proprietary vehicles under strict FIA regulations, demonstrating unparalleled innovation in every component.\n• The sport combines elite athletic performance with precision engineering – pit crews execute complete tire changes in under 2 seconds, while drivers withstand extreme G-forces requiring exceptional physical conditioning.\n• F1's global impact extends beyond entertainment, driving technological advancements that ultimately benefit consumer automotive safety and performance.",
    "verbosity_level": 5,
    "previous_verbosity_level": 5,
    "tone_type": "AUTHORITATIVE",
    "tone_instructions": null
}
```
Response:
```json
"# Formula 1: Engineering Excellence at 350 km/h\n\n## Technological Mastery\nFormula 1 stands unequivocally as the pinnacle of motorsport technology, showcasing vehicles engineered to achieve astonishing velocities exceeding 350 km/h. This remarkable performance is made possible through meticulously designed aerodynamic systems that generate precise downforce values, coupled with hybrid turbocharged power units that deliver extraordinary power-to-weight ratios unmatched in any other motorsport discipline. The technological complexity of these machines requires teams to employ hundreds of engineers working with computational fluid dynamics, wind tunnel testing, and advanced materials science to gain mere milliseconds of advantage.\n\n## Regulatory Innovation Framework\nThe FIA maintains a stringent regulatory environment within which each constructor must develop their proprietary vehicles. These comprehensive technical regulations—often exceeding 100 pages of detailed specifications—create a fascinating engineering challenge where teams must innovate within deliberately constrained parameters. This regulatory framework has consistently driven unprecedented technological advancement, with teams investing hundreds of millions of dollars annually in research and development to explore every possible performance enhancement. The competitive pressure creates a relentless innovation cycle, with technical breakthroughs occurring at a pace unparalleled in other engineering fields.\n\n## Human-Machine Interface Excellence\nThe extraordinary synergy between elite athletic performance and precision engineering distinguishes Formula 1 from all other sports. Pit crews demonstrate this through choreographed tire changes completed in under 2 seconds—a process requiring months of specialized training and custom-designed pneumatic equipment. Meanwhile, drivers endure physical conditions that would incapacitate untrained individuals, routinely withstanding lateral G-forces of 5-6G in corners and experiencing extreme cardiovascular demands throughout races lasting over 90 minutes. Their physical conditioning regimens are scientifically developed with performance metrics that rival Olympic athletes, while simultaneously mastering the cognitive demands of strategic race management and real-time vehicle optimization.\n\n## Global Technological Impact\nFormula 1's influence extends far beyond the entertainment sphere, functioning as a high-speed research and development laboratory with global implications. Technological innovations pioneered in F1—including carbon fiber composites, active suspension systems, energy recovery mechanisms, and advanced telemetry—have demonstrably transitioned to consumer automotive applications. Safety advances developed under racing conditions, such as impact-absorbing structures and crash data analysis, have directly contributed to significant improvements in passenger vehicle safety standards worldwide. The sport's recent commitment to sustainability has accelerated development in energy-efficient technologies, with potential applications extending beyond automotive into broader transportation and energy sectors, establishing Formula 1 as an unparalleled catalyst for technological advancement with tangible societal benefits."
```
## Create Slides
WSS: wss://alai-standalone-backend.getalai.com/ws/create-slides-from-outlines
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body: 
```json
{
    "auth_token": "eyJhbGciOiJIUzI1NiIsImtpZCI6IldweTRON29pb3ZueDNMTnEiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2VzY2hvdHRoamdsamJ4amVyY3puLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiJkZTJiMDE3Mi00NjcyLTRlNmUtYjQyZC0zMzI4NDg1NGZkODIiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzQzOTI1ODc5LCJpYXQiOjE3NDM5MjIyNzksImVtYWlsIjoiaGlAMHhhamlua3lhLmluIiwicGhvbmUiOiIiLCJhcHBfbWV0YWRhdGEiOnsicHJvdmlkZXIiOiJlbWFpbCIsInByb3ZpZGVycyI6WyJlbWFpbCJdfSwidXNlcl9tZXRhZGF0YSI6eyJlbWFpbCI6ImhpQDB4YWppbmt5YS5pbiIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaG9uZV92ZXJpZmllZCI6ZmFsc2UsInN1YiI6ImRlMmIwMTcyLTQ2NzItNGU2ZS1iNDJkLTMzMjg0ODU0ZmQ4MiJ9LCJyb2xlIjoiYXV0aGVudGljYXRlZCIsImFhbCI6ImFhbDEiLCJhbXIiOlt7Im1ldGhvZCI6InBhc3N3b3JkIiwidGltZXN0YW1wIjoxNzQzODcwODQzfV0sInNlc3Npb25faWQiOiJkY2Y3YWMxMy02YzIzLTRmOTMtODNiYS00MzljOWJlOGUwOWYiLCJpc19hbm9ueW1vdXMiOmZhbHNlfQ.b0MNLNMFkFrv_Rsbq3rreOmu-dkMmgSkb7MTw6jCtuc",
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "slide_outlines": [
        {
            "heading": "Formula 1 Racing – Speed, Strategy & Spectacle",
            "slide_context": "- Title: Formula 1 Racing – Speed, Strategy & Spectacle\n- Subtitle: The Pinnacle of Motorsport\n- Include the author's name and the date he won.",
            "slide_instructions": "Use a title and author layout. Include an action image from a Formula 1 race as the background.",
            "images_on_slide": [
                {
                    "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9",
                    "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9"
                }
            ]
        },
        {
            "heading": "What is Formula 1?",
            "slide_context": "- Formula 1 (F1) is the highest class of international single-seater auto racing, governed by the Fédération Internationale de l'Automobile (FIA).\n- Known for its speed, technology, drama, and a global fanbase spanning continents.\n- A series of Grand Prix races held on specially designed circuits or public roads worldwide.\n- Countries hosting races include Monaco, Italy, the UK, Japan, and the United States.\n- Features constructors (teams) like Ferrari, Mercedes, Red Bull Racing, McLaren, and more, competing to become World Champions.\n- Each season consists of:\n  - A Drivers' Championship (for individual drivers)\n  - A Constructors' Championship (for teams)",
            "slide_instructions": "Use a visually engaging layout with a dark background and red, white, and yellow accents. Include high-quality images of F1 cars and race tracks. Add icons for speed and trophies.",
            "images_on_slide": [
                {
                    "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/59ba3786-bbe6-46e9-96b9-343c0dfb5295",
                    "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/59ba3786-bbe6-46e9-96b9-343c0dfb5295"
                }
            ]
        },
        {
            "heading": "The Cars",
            "slide_context": "- F1 cars are technological marvels:\n  - Lightweight, aerodynamic, and extremely fast (reaching speeds over 350 km/h or 220 mph).\n  - Powered by hybrid turbocharged engines.\n  - Every part is optimized for performance, down to the millimeter.\n- Each team designs its own car under strict regulations.\n- Innovation is pushed in areas like aerodynamics, engine efficiency, and safety.",
            "slide_instructions": "Use a layout that highlights the technical aspects of F1 cars. Include images of F1 cars and diagrams showcasing aerodynamics. Use icons for speed and technology.",
            "images_on_slide": [
                {
                    "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/625313b4-c090-4287-bdbe-7072b22d0715",
                    "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/625313b4-c090-4287-bdbe-7072b22d0715"
                }
            ]
        },
        {
            "heading": "The Drivers",
            "slide_context": "- F1 drivers are among the most skilled athletes in the world.\n- It takes unmatched reflexes, precision, and mental focus to drive an F1 car.\n- Legendary drivers include:\n  - Michael Schumacher\n  - Ayrton Senna\n  - Lewis Hamilton\n  - Sebastian Vettel\n- Current stars include:\n  - Max Verstappen\n  - Charles Leclerc\n  - Lando Norris\n  - George Russell",
            "slide_instructions": "Use a layout that emphasizes the drivers' skills and achievements. Include images of legendary and current drivers. Add icons for helmets and trophies.",
            "images_on_slide": [
                {
                    "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/86035c33-4530-4141-8131-e97763b5a9ac",
                    "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/86035c33-4530-4141-8131-e97763b5a9ac"
                }
            ]
        },
        {
            "heading": "F1 Fun Facts",
            "slide_context": "- F1 pit crews can change all four tires on a car in under 2 seconds.\n- The Monaco Grand Prix is considered the most glamorous race on the calendar.\n- A modern F1 car can go from 0 to 100 km/h and back to 0 in about 4 seconds.",
            "slide_instructions": "Use a fun and engaging layout with rapid-fire facts. Include images of pit crews, the Monaco Grand Prix, and F1 cars in action. Add icons for speed and tires.",
            "images_on_slide": [
                {
                    "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/ffae7a6d-9cd3-4d98-aa0f-6f3cab3451ec",
                    "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/ffae7a6d-9cd3-4d98-aa0f-6f3cab3451ec"
                }
            ]
        }
    ],
    "raw_context": "🏎️ Formula 1 Racing – The Pinnacle of Motorsport\nFormula 1 (F1) is the highest class of international single-seater auto racing, governed by the Fédération Internationale de l'Automobile (FIA). It’s known for its speed, technology, drama, and a global fanbase that spans across continents.\n\n🏁 What is F1?\nFormula 1 is a series of Grand Prix races held on specially designed circuits or public roads across the world. These races take place in countries like Monaco, Italy, the UK, Japan, and the United States. The sport features constructors (teams) like Ferrari, Mercedes, Red Bull Racing, McLaren, and more, competing to become World Champions.\n\nEach season consists of:\n\nA Drivers' Championship (for individual drivers)\n\nA Constructors' Championship (for teams)\n\n🔧 The Cars\nF1 cars are technological marvels — lightweight, aerodynamic, and extremely fast (reaching speeds over 350 km/h or 220 mph). They are powered by hybrid turbocharged engines, and every part is optimized for performance, down to the millimeter.\n\nEach team designs its own car under strict regulations, pushing the limits of innovation in aerodynamics, engine efficiency, and safety.\n\n👨‍✈️ The Drivers\nF1 drivers are among the most skilled athletes in the world. It takes unmatched reflexes, precision, and mental focus to drive an F1 car. Legends like Michael Schumacher, Ayrton Senna, Lewis Hamilton, and Sebastian Vettel have all left their mark on the sport. Today, stars like Max Verstappen, Charles Leclerc, Lando Norris, and George Russell continue the legacy.\n\n🧠 Strategy and Teamwork\nAn F1 race isn’t just about driving fast. Teams use real-time data, pit strategies, tire choices, and weather predictions to gain an edge. The races often come down to split-second decisions, and behind every driver is a crew of engineers, strategists, and mechanics working together.\n\n📅 The Race Weekend\nEach race weekend includes:\n\nPractice Sessions – Drivers get used to the track.\n\nQualifying – Determines the starting grid.\n\nRace Day (Sunday) – 300+ kilometers of high-speed competition.\n\nPoints are awarded based on finishing position, and the driver and team with the most points at the end of the season are crowned World Champions.\n\n🌍 Global Impact\nFormula 1 is broadcast in over 180 countries, with millions of fans tuning in. It’s not just a sport — it’s a spectacle combining sport, engineering, entertainment, and cutting-edge technology.\n\nF1 has also been a driver of innovation, with many car safety and performance features first developed in F1 making their way to regular road cars.\n\n⚙️ Fun Fact\nF1 pit crews can change all four tires on a car in under 2 seconds.\n\nMonaco Grand Prix is considered the most glamorous race on the calendar.\n\nA modern F1 car can go from 0 to 100 km/h and back to 0 in about 4 seconds!",
    "presentation_instructions": "Create a visually engaging and informative presentation titled \"Formula 1 Racing – Speed, Strategy & Spectacle\".\n\n📊 Presentation Details:\n\nTotal slides: 10 to 12\n\nAudience: General public (ages 15+), not experts in F1\n\nTone: Exciting, educational, and accessible\n\nVisual style: Use dark backgrounds with red, white, and yellow accents to reflect the F1 aesthetic. Incorporate high-quality images of F1 cars, famous drivers, race tracks, pit crews, and iconic moments. Include icons for speed, trophies, tires, helmets, etc.\n\nFont: Sleek and modern (like F1 branding)\n\nAnimations: Smooth, subtle transitions — not too flashy\n\n📌 Slide Outline:\n\nTitle Slide – Title, subtitle, and an action image from a race\n\nWhat is Formula 1? – Brief intro to the sport and its global appeal\n\nHistory of F1 – Origins, evolution, and iconic moments\n\nThe Cars – Speed, tech specs, aerodynamics, and design\n\nThe Drivers – Skill, reflexes, and famous legends (e.g., Schumacher, Senna, Hamilton, Verstappen)\n\nThe Teams – Top constructors (Ferrari, Red Bull, Mercedes, McLaren)\n\nHow a Race Weekend Works – Practice, Qualifying, Race Day explained simply\n\nStrategy & Teamwork – Pit stops, tire choices, and data-driven decisions\n\nThe Global Calendar – Famous circuits and global reach (Monaco, Silverstone, Suzuka, etc.)\n\nF1 Fun Facts – Rapid-fire cool facts about speed, pit stops, and tech\n\nImpact & Innovation – F1’s influence on car tech and safety\n\nClosing Slide – Summary and a quote like “F1 is not just a race, it’s a battle of minds and machines.”",
    "starting_slide_order": 0,
    "update_tone_verbosity_calibration_status": true
}
```

Response 1/Presentation:
```json
{
    "auth_token": "eyJhbGciOiJIUzI1NiIsImtpZCI6IldweTRON29pb3ZueDNMTnEiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2VzY2hvdHRoamdsamJ4amVyY3puLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiJkZTJiMDE3Mi00NjcyLTRlNmUtYjQyZC0zMzI4NDg1NGZkODIiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzQzOTI1ODc5LCJpYXQiOjE3NDM5MjIyNzksImVtYWlsIjoiaGlAMHhhamlua3lhLmluIiwicGhvbmUiOiIiLCJhcHBfbWV0YWRhdGEiOnsicHJvdmlkZXIiOiJlbWFpbCIsInByb3ZpZGVycyI6WyJlbWFpbCJdfSwidXNlcl9tZXRhZGF0YSI6eyJlbWFpbCI6ImhpQDB4YWppbmt5YS5pbiIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaG9uZV92ZXJpZmllZCI6ZmFsc2UsInN1YiI6ImRlMmIwMTcyLTQ2NzItNGU2ZS1iNDJkLTMzMjg0ODU0ZmQ4MiJ9LCJyb2xlIjoiYXV0aGVudGljYXRlZCIsImFhbCI6ImFhbDEiLCJhbXIiOlt7Im1ldGhvZCI6InBhc3N3b3JkIiwidGltZXN0YW1wIjoxNzQzODcwODQzfV0sInNlc3Npb25faWQiOiJkY2Y3YWMxMy02YzIzLTRmOTMtODNiYS00MzljOWJlOGUwOWYiLCJpc19hbm9ueW1vdXMiOmZhbHNlfQ.b0MNLNMFkFrv_Rsbq3rreOmu-dkMmgSkb7MTw6jCtuc",
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "slide_outlines": [
        {
            "heading": "Formula 1 Racing – Speed, Strategy & Spectacle",
            "slide_context": "- Title: Formula 1 Racing – Speed, Strategy & Spectacle\n- Subtitle: The Pinnacle of Motorsport\n- Include the author's name and the date he won.",
            "slide_instructions": "Use a title and author layout. Include an action image from a Formula 1 race as the background.",
            "images_on_slide": [
                {
                    "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9",
                    "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9"
                }
            ]
        },
        {
            "heading": "What is Formula 1?",
            "slide_context": "- Formula 1 (F1) is the highest class of international single-seater auto racing, governed by the Fédération Internationale de l'Automobile (FIA).\n- Known for its speed, technology, drama, and a global fanbase spanning continents.\n- A series of Grand Prix races held on specially designed circuits or public roads worldwide.\n- Countries hosting races include Monaco, Italy, the UK, Japan, and the United States.\n- Features constructors (teams) like Ferrari, Mercedes, Red Bull Racing, McLaren, and more, competing to become World Champions.\n- Each season consists of:\n  - A Drivers' Championship (for individual drivers)\n  - A Constructors' Championship (for teams)",
            "slide_instructions": "Use a visually engaging layout with a dark background and red, white, and yellow accents. Include high-quality images of F1 cars and race tracks. Add icons for speed and trophies.",
            "images_on_slide": [
                {
                    "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/59ba3786-bbe6-46e9-96b9-343c0dfb5295",
                    "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/59ba3786-bbe6-46e9-96b9-343c0dfb5295"
                }
            ]
        },
        {
            "heading": "The Cars",
            "slide_context": "- F1 cars are technological marvels:\n  - Lightweight, aerodynamic, and extremely fast (reaching speeds over 350 km/h or 220 mph).\n  - Powered by hybrid turbocharged engines.\n  - Every part is optimized for performance, down to the millimeter.\n- Each team designs its own car under strict regulations.\n- Innovation is pushed in areas like aerodynamics, engine efficiency, and safety.",
            "slide_instructions": "Use a layout that highlights the technical aspects of F1 cars. Include images of F1 cars and diagrams showcasing aerodynamics. Use icons for speed and technology.",
            "images_on_slide": [
                {
                    "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/625313b4-c090-4287-bdbe-7072b22d0715",
                    "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/625313b4-c090-4287-bdbe-7072b22d0715"
                }
            ]
        },
        {
            "heading": "The Drivers",
            "slide_context": "- F1 drivers are among the most skilled athletes in the world.\n- It takes unmatched reflexes, precision, and mental focus to drive an F1 car.\n- Legendary drivers include:\n  - Michael Schumacher\n  - Ayrton Senna\n  - Lewis Hamilton\n  - Sebastian Vettel\n- Current stars include:\n  - Max Verstappen\n  - Charles Leclerc\n  - Lando Norris\n  - George Russell",
            "slide_instructions": "Use a layout that emphasizes the drivers' skills and achievements. Include images of legendary and current drivers. Add icons for helmets and trophies.",
            "images_on_slide": [
                {
                    "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/86035c33-4530-4141-8131-e97763b5a9ac",
                    "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/86035c33-4530-4141-8131-e97763b5a9ac"
                }
            ]
        },
        {
            "heading": "F1 Fun Facts",
            "slide_context": "- F1 pit crews can change all four tires on a car in under 2 seconds.\n- The Monaco Grand Prix is considered the most glamorous race on the calendar.\n- A modern F1 car can go from 0 to 100 km/h and back to 0 in about 4 seconds.",
            "slide_instructions": "Use a fun and engaging layout with rapid-fire facts. Include images of pit crews, the Monaco Grand Prix, and F1 cars in action. Add icons for speed and tires.",
            "images_on_slide": [
                {
                    "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/ffae7a6d-9cd3-4d98-aa0f-6f3cab3451ec",
                    "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/ffae7a6d-9cd3-4d98-aa0f-6f3cab3451ec"
                }
            ]
        }
    ],
    "raw_context": "🏎️ Formula 1 Racing – The Pinnacle of Motorsport\nFormula 1 (F1) is the highest class of international single-seater auto racing, governed by the Fédération Internationale de l'Automobile (FIA). It’s known for its speed, technology, drama, and a global fanbase that spans across continents.\n\n🏁 What is F1?\nFormula 1 is a series of Grand Prix races held on specially designed circuits or public roads across the world. These races take place in countries like Monaco, Italy, the UK, Japan, and the United States. The sport features constructors (teams) like Ferrari, Mercedes, Red Bull Racing, McLaren, and more, competing to become World Champions.\n\nEach season consists of:\n\nA Drivers' Championship (for individual drivers)\n\nA Constructors' Championship (for teams)\n\n🔧 The Cars\nF1 cars are technological marvels — lightweight, aerodynamic, and extremely fast (reaching speeds over 350 km/h or 220 mph). They are powered by hybrid turbocharged engines, and every part is optimized for performance, down to the millimeter.\n\nEach team designs its own car under strict regulations, pushing the limits of innovation in aerodynamics, engine efficiency, and safety.\n\n👨‍✈️ The Drivers\nF1 drivers are among the most skilled athletes in the world. It takes unmatched reflexes, precision, and mental focus to drive an F1 car. Legends like Michael Schumacher, Ayrton Senna, Lewis Hamilton, and Sebastian Vettel have all left their mark on the sport. Today, stars like Max Verstappen, Charles Leclerc, Lando Norris, and George Russell continue the legacy.\n\n🧠 Strategy and Teamwork\nAn F1 race isn’t just about driving fast. Teams use real-time data, pit strategies, tire choices, and weather predictions to gain an edge. The races often come down to split-second decisions, and behind every driver is a crew of engineers, strategists, and mechanics working together.\n\n📅 The Race Weekend\nEach race weekend includes:\n\nPractice Sessions – Drivers get used to the track.\n\nQualifying – Determines the starting grid.\n\nRace Day (Sunday) – 300+ kilometers of high-speed competition.\n\nPoints are awarded based on finishing position, and the driver and team with the most points at the end of the season are crowned World Champions.\n\n🌍 Global Impact\nFormula 1 is broadcast in over 180 countries, with millions of fans tuning in. It’s not just a sport — it’s a spectacle combining sport, engineering, entertainment, and cutting-edge technology.\n\nF1 has also been a driver of innovation, with many car safety and performance features first developed in F1 making their way to regular road cars.\n\n⚙️ Fun Fact\nF1 pit crews can change all four tires on a car in under 2 seconds.\n\nMonaco Grand Prix is considered the most glamorous race on the calendar.\n\nA modern F1 car can go from 0 to 100 km/h and back to 0 in about 4 seconds!",
    "presentation_instructions": "Create a visually engaging and informative presentation titled \"Formula 1 Racing – Speed, Strategy & Spectacle\".\n\n📊 Presentation Details:\n\nTotal slides: 10 to 12\n\nAudience: General public (ages 15+), not experts in F1\n\nTone: Exciting, educational, and accessible\n\nVisual style: Use dark backgrounds with red, white, and yellow accents to reflect the F1 aesthetic. Incorporate high-quality images of F1 cars, famous drivers, race tracks, pit crews, and iconic moments. Include icons for speed, trophies, tires, helmets, etc.\n\nFont: Sleek and modern (like F1 branding)\n\nAnimations: Smooth, subtle transitions — not too flashy\n\n📌 Slide Outline:\n\nTitle Slide – Title, subtitle, and an action image from a race\n\nWhat is Formula 1? – Brief intro to the sport and its global appeal\n\nHistory of F1 – Origins, evolution, and iconic moments\n\nThe Cars – Speed, tech specs, aerodynamics, and design\n\nThe Drivers – Skill, reflexes, and famous legends (e.g., Schumacher, Senna, Hamilton, Verstappen)\n\nThe Teams – Top constructors (Ferrari, Red Bull, Mercedes, McLaren)\n\nHow a Race Weekend Works – Practice, Qualifying, Race Day explained simply\n\nStrategy & Teamwork – Pit stops, tire choices, and data-driven decisions\n\nThe Global Calendar – Famous circuits and global reach (Monaco, Silverstone, Suzuka, etc.)\n\nF1 Fun Facts – Rapid-fire cool facts about speed, pit stops, and tech\n\nImpact & Innovation – F1’s influence on car tech and safety\n\nClosing Slide – Summary and a quote like “F1 is not just a race, it’s a battle of minds and machines.”",
    "starting_slide_order": 0,
    "update_tone_verbosity_calibration_status": true
}
```

Response 2/Slide 1:
```json
{
    "id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "slide_order": 0,
    "color_set_id": 0,
    "variants": [],
    "created_at": "2025-04-06T07:15:43.672211+00:00",
    "active_variant_id": null,
    "slide_outline": {
        "id": "f00d7ffc-096e-4b01-94ad-a7c6597723f3",
        "created_at": "2025-04-06T07:50:09.567209+00:00",
        "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
        "slide_title": "Formula 1 Racing – Speed, Strategy & Spectacle",
        "slide_context": "- Title: Formula 1 Racing – Speed, Strategy & Spectacle\n- Subtitle: The Pinnacle of Motorsport\n- Include the author's name and the date he won.",
        "slide_instructions": "Use a title and author layout. Include an action image from a Formula 1 race as the background.",
        "images_on_slide": [
            {
                "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9",
                "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9"
            }
        ]
    },
    "slide_context": "- Title: Formula 1 Racing – Speed, Strategy & Spectacle\n- Subtitle: The Pinnacle of Motorsport\n- Include the author's name and the date he won.",
    "slide_instructions": "Use a title and author layout. Include an action image from a Formula 1 race as the background.",
    "presentation_context": "• This is the title slide for a 10-12 slide presentation aimed at the general public (ages 15+).\n• Visual style should use dark backgrounds with red, white, and yellow accents to reflect the F1 aesthetic.\n• Font should be sleek and modern, similar to F1 branding.\n• The presentation will cover F1 basics, history, cars, drivers, teams, race weekends, strategy, circuits, and innovation.\n• The presentation is educational and accessible in tone.",
    "slide_status": "VARIANT_GENERATION_SELECTION"
}
```

Response 3/Variant 1 of Slide 1:
```json
{
    "id": "886ebd49-0457-4589-9cfa-7e820d0d8f93",
    "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "element_slide": {
        "type": "AI_GENERATED_LAYOUT",
        "elements": [
            [
                {
                    "id": "c6098c59-938c-4688-bb1e-b8ae646dbde5",
                    "type": "textbox",
                    "subtype": "mixed",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": null,
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": 503,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": "center",
                        "verticalAlignment": "middle"
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "Max Verstappen\n# Formula 1 Racing – Speed, Strategy & Spectacle",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ],
            [
                {
                    "id": "28e76bda-5740-4d15-b016-3b54b1283b3f",
                    "type": "textbox",
                    "subtype": "mixed",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "c6098c59-938c-4688-bb1e-b8ae646dbde5",
                            "delta": "auto"
                        },
                        "left": null
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": 56,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": "center",
                        "verticalAlignment": "middle"
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "April 06, 2025",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ]
        ]
    },
    "is_discarded": false,
    "created_at": "2025-04-06T07:50:18.351319+00:00"
}
```

Response 4/Variant 2 of Slide 1:
```json
{
    "id": "06f0ba4b-e377-410d-9acb-1e09f821b7b8",
    "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "element_slide": {
        "type": "AI_GENERATED_LAYOUT",
        "elements": [
            [
                {
                    "id": "20a15f5d-6a69-4e75-8277-5389ce895be6",
                    "type": "textbox",
                    "subtype": "mixed",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": null,
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": 503,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": "center",
                        "verticalAlignment": "middle"
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "Max Verstappen\n# Formula 1 Racing – Speed, Strategy & Spectacle",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ],
            [
                {
                    "id": "aa257885-f667-4740-a57c-5ee0a845c16c",
                    "type": "textbox",
                    "subtype": "mixed",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "20a15f5d-6a69-4e75-8277-5389ce895be6",
                            "delta": "auto"
                        },
                        "left": null
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": 56,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": "center",
                        "verticalAlignment": "middle"
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "April 06, 2025",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ]
        ]
    },
    "is_discarded": false,
    "created_at": "2025-04-06T07:50:18.692793+00:00"
}
```
Response 5/Variant 3 of Slide 1:
```json
{
    "id": "45f8cac3-0f5f-448b-a61a-d6fdb65e5f11",
    "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "element_slide": {
        "type": "AI_GENERATED_LAYOUT",
        "elements": [
            [
                {
                    "id": "12292943-64c8-4b4f-b756-e565169f70e5",
                    "type": "textbox",
                    "subtype": "mixed",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": null,
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": 503,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": "center",
                        "verticalAlignment": "middle"
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "Max Verstappen\n# Formula 1 Racing – Speed, Strategy & Spectacle",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ],
            [
                {
                    "id": "e7f3f52e-fab2-44c4-8cb6-2dbbdbdf8c8f",
                    "type": "textbox",
                    "subtype": "mixed",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "12292943-64c8-4b4f-b756-e565169f70e5",
                            "delta": "auto"
                        },
                        "left": null
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": 56,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": "center",
                        "verticalAlignment": "middle"
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "April 06, 2025",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ]
        ]
    },
    "is_discarded": false,
    "created_at": "2025-04-06T07:50:18.83193+00:00"
}
```

Response 6/Variant 4 of Slide 1:
```json
{
    "id": "4e56d9ec-2b52-4f98-b8dc-8ce170fe3bd8",
    "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "element_slide": {
        "type": "AI_GENERATED_LAYOUT",
        "elements": [
            [
                {
                    "id": "4dfb4579-6d3a-40d9-a30d-aea37d802265",
                    "type": "textbox",
                    "subtype": "mixed",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": null,
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": 503,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": "center",
                        "verticalAlignment": "middle"
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "Lewis Hamilton\n# Formula 1 Racing – Speed, Strategy & Spectacle",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ],
            [
                {
                    "id": "e51f976f-be70-43a0-b271-1eb210a76c9a",
                    "type": "textbox",
                    "subtype": "mixed",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "4dfb4579-6d3a-40d9-a30d-aea37d802265",
                            "delta": "auto"
                        },
                        "left": null
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": 56,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": "center",
                        "verticalAlignment": "middle"
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "April 06, 2025",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ]
        ]
    },
    "is_discarded": false,
    "created_at": "2025-04-06T07:50:19.083471+00:00"
}
```

## Set Active Variant
API: https://alai-standalone-backend.getalai.com/set-active-variant <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
```json
{
    "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "variant_id": "886ebd49-0457-4589-9cfa-7e820d0d8f93"
}
```
Response:
```json
{
    "success": true,
    "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "active_variant_id": "886ebd49-0457-4589-9cfa-7e820d0d8f93"
}
```

## Update Slide Entity
API: https://alai-standalone-backend.getalai.com/update-slide-entity <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
```json
{
    "variants": [_add_all_the_variants_obtained_here],
    "id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "slide_order": 0,
    "color_set_id": 0,
    "created_at": "2025-04-06T07:15:43.672211+00:00",
    "active_variant_id": "886ebd49-0457-4589-9cfa-7e820d0d8f93",
    "slide_outline": {
        "id": "f00d7ffc-096e-4b01-94ad-a7c6597723f3",
        "created_at": "2025-04-06T07:50:09.567209+00:00",
        "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
        "slide_title": "Formula 1 Racing – Speed, Strategy & Spectacle",
        "slide_context": "- Title: Formula 1 Racing – Speed, Strategy & Spectacle\n- Subtitle: The Pinnacle of Motorsport\n- Include the author's name and the date he won.",
        "slide_instructions": "Use a title and author layout. Include an action image from a Formula 1 race as the background.",
        "images_on_slide": [
            {
                "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9",
                "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9"
            }
        ]
    },
    "slide_context": "- Title: Formula 1 Racing – Speed, Strategy & Spectacle\n- Subtitle: The Pinnacle of Motorsport\n- Include the author's name and the date he won.",
    "slide_instructions": "Use a title and author layout. Include an action image from a Formula 1 race as the background.",
    "presentation_context": "• This is the title slide for a 10-12 slide presentation aimed at the general public (ages 15+).\n• Visual style should use dark backgrounds with red, white, and yellow accents to reflect the F1 aesthetic.\n• Font should be sleek and modern, similar to F1 branding.\n• The presentation will cover F1 basics, history, cars, drivers, teams, race weekends, strategy, circuits, and innovation.\n• The presentation is educational and accessible in tone.",
    "slide_status": "VARIANT_GENERATION_SELECTION"
}
```
Response:
```json
{
    "id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "slide_order": 0,
    "color_set_id": 0,
    "variants": [_variants_added_in_the_body_],
    "created_at": "2025-04-06T07:15:43.672211+00:00",
    "active_variant_id": "886ebd49-0457-4589-9cfa-7e820d0d8f93",
    "slide_outline": {
        "id": "f00d7ffc-096e-4b01-94ad-a7c6597723f3",
        "created_at": "2025-04-06T07:50:09.567209+00:00",
        "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
        "slide_title": "Formula 1 Racing – Speed, Strategy & Spectacle",
        "slide_context": "- Title: Formula 1 Racing – Speed, Strategy & Spectacle\n- Subtitle: The Pinnacle of Motorsport\n- Include the author's name and the date he won.",
        "slide_instructions": "Use a title and author layout. Include an action image from a Formula 1 race as the background.",
        "images_on_slide": [
            {
                "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9",
                "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/2630b31d-f5a7-45e5-a93d-fc1bd3a74dc9"
            }
        ]
    },
    "slide_context": "- Title: Formula 1 Racing – Speed, Strategy & Spectacle\n- Subtitle: The Pinnacle of Motorsport\n- Include the author's name and the date he won.",
    "slide_instructions": "Use a title and author layout. Include an action image from a Formula 1 race as the background.",
    "presentation_context": "• This is the title slide for a 10-12 slide presentation aimed at the general public (ages 15+).\n• Visual style should use dark backgrounds with red, white, and yellow accents to reflect the F1 aesthetic.\n• Font should be sleek and modern, similar to F1 branding.\n• The presentation will cover F1 basics, history, cars, drivers, teams, race weekends, strategy, circuits, and innovation.\n• The presentation is educational and accessible in tone.",
    "slide_status": "VARIANT_GENERATION_SELECTION"
}
```

## Set Slide Status
API: https://alai-standalone-backend.getalai.com/set-slide-status <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
```json
{
    "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "slide_status": "DEFAULT"
}
```
Response:
```json
{"slide_id":"fdc95759-e469-4639-95cd-93464bdb926a","slide_status":"DEFAULT"}
```

## Pick Slide Variant
API:   https://alai-standalone-backend.getalai.com/pick-slide-variant <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
```json
{
    "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "variant_id": "886ebd49-0457-4589-9cfa-7e820d0d8f93"
}
```
Response:
```json
{
    "slide_id": "fdc95759-e469-4639-95cd-93464bdb926a",
    "variant_id": "886ebd49-0457-4589-9cfa-7e820d0d8f93"
}
```
# For Remaining Slides
## Create and stream slides
WSS: wss://alai-standalone-backend.getalai.com/ws/create-and-stream-slide-variants <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body: 
```json
{
    "auth_token": "eyJhbGciOiJIUzI1NiIsImtpZCI6IldweTRON29pb3ZueDNMTnEiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2VzY2hvdHRoamdsamJ4amVyY3puLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiJkZTJiMDE3Mi00NjcyLTRlNmUtYjQyZC0zMzI4NDg1NGZkODIiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzQzOTI5NDc4LCJpYXQiOjE3NDM5MjU4NzgsImVtYWlsIjoiaGlAMHhhamlua3lhLmluIiwicGhvbmUiOiIiLCJhcHBfbWV0YWRhdGEiOnsicHJvdmlkZXIiOiJlbWFpbCIsInByb3ZpZGVycyI6WyJlbWFpbCJdfSwidXNlcl9tZXRhZGF0YSI6eyJlbWFpbCI6ImhpQDB4YWppbmt5YS5pbiIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaG9uZV92ZXJpZmllZCI6ZmFsc2UsInN1YiI6ImRlMmIwMTcyLTQ2NzItNGU2ZS1iNDJkLTMzMjg0ODU0ZmQ4MiJ9LCJyb2xlIjoiYXV0aGVudGljYXRlZCIsImFhbCI6ImFhbDEiLCJhbXIiOlt7Im1ldGhvZCI6InBhc3N3b3JkIiwidGltZXN0YW1wIjoxNzQzODcwODQzfV0sInNlc3Npb25faWQiOiJkY2Y3YWMxMy02YzIzLTRmOTMtODNiYS00MzljOWJlOGUwOWYiLCJpc19hbm9ueW1vdXMiOmZhbHNlfQ.EBTyKbYE3_GVI2mSIAOGWqPsq3UCEayupINNk8IAXHM",
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "slide_id": "24a8fac0-f9f1-4ff7-9567-31cf6837c06d",
    "slide_title": "What is Formula 1?",
    "slide_specific_context": "- Formula 1 (F1) is the highest class of international single-seater auto racing, governed by the Fédération Internationale de l'Automobile (FIA).\n- Known for its speed, technology, drama, and a global fanbase spanning continents.\n- A series of Grand Prix races held on specially designed circuits or public roads worldwide.\n- Countries hosting races include Monaco, Italy, the UK, Japan, and the United States.\n- Features constructors (teams) like Ferrari, Mercedes, Red Bull Racing, McLaren, and more, competing to become World Champions.\n- Each season consists of:\n  - A Drivers' Championship (for individual drivers)\n  - A Constructors' Championship (for teams)",
    "images_on_slide": [
        {
            "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/59ba3786-bbe6-46e9-96b9-343c0dfb5295",
            "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/59ba3786-bbe6-46e9-96b9-343c0dfb5295"
        }
    ],
    "additional_instructions": "Use a visually engaging layout with a dark background and red, white, and yellow accents. Include high-quality images of F1 cars and race tracks. Add icons for speed and trophies.",
    "layout_type": "AI_GENERATED_LAYOUT",
    "update_tone_verbosity_calibration_status": false
}
```
Response 1/Slide:
```json
{
    "id": "24a8fac0-f9f1-4ff7-9567-31cf6837c06d",
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "slide_order": 1,
    "color_set_id": 0,
    "variants": [],
    "created_at": "2025-04-06T07:50:09.654659+00:00",
    "active_variant_id": null,
    "slide_outline": {
        "id": "412e3ea0-1894-4ea1-92c9-6c9e25e14f92",
        "created_at": "2025-04-06T07:50:09.700961+00:00",
        "slide_id": "24a8fac0-f9f1-4ff7-9567-31cf6837c06d",
        "slide_title": "What is Formula 1?",
        "slide_context": "- Formula 1 (F1) is the highest class of international single-seater auto racing, governed by the Fédération Internationale de l'Automobile (FIA).\n- Known for its speed, technology, drama, and a global fanbase spanning continents.\n- A series of Grand Prix races held on specially designed circuits or public roads worldwide.\n- Countries hosting races include Monaco, Italy, the UK, Japan, and the United States.\n- Features constructors (teams) like Ferrari, Mercedes, Red Bull Racing, McLaren, and more, competing to become World Champions.\n- Each season consists of:\n  - A Drivers' Championship (for individual drivers)\n  - A Constructors' Championship (for teams)",
        "slide_instructions": "Use a visually engaging layout with a dark background and red, white, and yellow accents. Include high-quality images of F1 cars and race tracks. Add icons for speed and trophies.",
        "images_on_slide": [
            {
                "file_path": "de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/59ba3786-bbe6-46e9-96b9-343c0dfb5295",
                "url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/59ba3786-bbe6-46e9-96b9-343c0dfb5295"
            }
        ]
    },
    "slide_context": "- Formula 1 (F1) is the highest class of international single-seater auto racing, governed by the Fédération Internationale de l'Automobile (FIA).\n- Known for its speed, technology, drama, and a global fanbase spanning continents.\n- A series of Grand Prix races held on specially designed circuits or public roads worldwide.\n- Countries hosting races include Monaco, Italy, the UK, Japan, and the United States.\n- Features constructors (teams) like Ferrari, Mercedes, Red Bull Racing, McLaren, and more, competing to become World Champions.\n- Each season consists of:\n  - A Drivers' Championship (for individual drivers)\n  - A Constructors' Championship (for teams)",
    "slide_instructions": "Use a visually engaging layout with a dark background and red, white, and yellow accents. Include high-quality images of F1 cars and race tracks. Add icons for speed and trophies.",
    "presentation_context": "• This appears to be the \"What is Formula 1?\" slide from the presentation outline (slide 2).\n• Aligns with the presentation's visual style requirements (dark background with red, white, yellow accents).\n• The title slide shown has Max Verstappen's name and is dated April 06, 2025.\n• Consider including an engaging image of an F1 car or race in action alongside these bullet points.\n• The presentation targets a general audience (15+), so technical terms should be approachable.",
    "slide_status": "VARIANT_GENERATION_SELECTION"
}
```
Response 2/Variant 1:
```json
{
    "id": "85604d00-b5f4-4346-8746-5dd69c29c31a",
    "slide_id": "24a8fac0-f9f1-4ff7-9567-31cf6837c06d",
    "element_slide": {
        "type": "AI_GENERATED_LAYOUT",
        "elements": [
            [
                {
                    "id": "353debe8-2e2d-471e-8ca5-b0488eb110c7",
                    "type": "textbox",
                    "subtype": "heading",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": null,
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": null,
                        "verticalAlignment": null
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "# What is Formula 1?",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ],
            [
                {
                    "id": "22643d22-fffd-4c63-a5dc-ca942510b8ba",
                    "type": "textbox",
                    "subtype": "mixed",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "353debe8-2e2d-471e-8ca5-b0488eb110c7",
                            "delta": "auto"
                        },
                        "left": null
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": null,
                        "verticalAlignment": null
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "Formula 1 (F1) is the **pinnacle of motorsport technology and competition**, officially governed by the Fédération Internationale de l'Automobile (FIA).\n\nThis elite racing series features:\n- High-performance single-seater cars competing at speeds exceeding 220 mph\n- A global championship spanning iconic circuits across five continents\n- Prestigious races in Monaco, Italy, UK, Japan, and the United States\n- Legendary teams including Ferrari, Mercedes, Red Bull Racing, and McLaren\n- Two concurrent championships each season:\n  - Drivers' Championship for individual competitors\n  - Constructors' Championship for teams\n\nF1 represents the absolute frontier of automotive engineering, human performance, and sporting drama, captivating millions of fans worldwide.",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ]
        ]
    },
    "is_discarded": false,
    "created_at": "2025-04-06T08:07:17.387938+00:00"
}
```
Response 3/Variant2:
```json
{
    "id": "31ec90cd-8e1b-4e03-8657-e775f12be7e7",
    "slide_id": "24a8fac0-f9f1-4ff7-9567-31cf6837c06d",
    "element_slide": {
        "type": "AI_GENERATED_LAYOUT",
        "elements": [
            [
                {
                    "id": "d75575a3-57cd-4ca4-806f-984f0a842352",
                    "type": "textbox",
                    "subtype": "heading",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": null,
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": null,
                        "verticalAlignment": null
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "# What is Formula 1?",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ],
            [
                {
                    "id": "d5ae1d25-d903-4fcd-b068-4be0569f1de9",
                    "type": "textbox",
                    "subtype": "mixed",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "d75575a3-57cd-4ca4-806f-984f0a842352",
                            "delta": "auto"
                        },
                        "left": null
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 12,
                        "horizontalAlignment": null,
                        "verticalAlignment": null
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "Formula 1 (F1) is the **highest class of international single-seater auto racing**, governed by the Fédération Internationale de l'Automobile (FIA).\n\nF1 is defined by:\n- **Cutting-edge technology** and engineering excellence\n- **Extraordinary speeds** exceeding 220 mph (350 km/h)\n- **Global competition** across specially designed circuits and street tracks\n- **Championship battles** in both Drivers' and Constructors' categories\n- **Prestigious teams** including Ferrari, Mercedes, Red Bull Racing, and McLaren\n- **Worldwide fanbase** spanning continents and cultures",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                },
                {
                    "id": "e6ccef56-5ab5-4c71-beb6-adb4c5642337",
                    "type": "container",
                    "subtype": "image_container",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "d75575a3-57cd-4ca4-806f-984f0a842352",
                            "delta": "auto"
                        },
                        "left": {
                            "element_id": "d5ae1d25-d903-4fcd-b068-4be0569f1de9",
                            "delta": "auto"
                        }
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 12
                    },
                    "parent_id": null,
                    "preset_type": "image_basic",
                    "elements": [
                        {
                            "id": "74ce42e6-4945-4762-85a7-a7e375edf875",
                            "type": "image",
                            "subtype": "top_level_image",
                            "array_index": 0,
                            "row_index": 0,
                            "relative_position": null,
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 2,
                                "gridColumnCount": "auto",
                                "crop": "auto"
                            },
                            "parent_id": "e6ccef56-5ab5-4c71-beb6-adb4c5642337",
                            "preset_type": null,
                            "content": {
                                "image_type": "USER_UPLOADED",
                                "mime_type": "image/png",
                                "image_url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/59ba3786-bbe6-46e9-96b9-343c0dfb5295",
                                "asset_id": null,
                                "original_image_height": null,
                                "original_image_width": null
                            },
                            "image_settings": "auto"
                        }
                    ],
                    "has_equal_children_width": false
                }
            ],
            [
                {
                    "id": "8a7d1303-78b5-41eb-93db-9bd88901003d",
                    "type": "textbox",
                    "subtype": "subheading",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "d5ae1d25-d903-4fcd-b068-4be0569f1de9",
                            "delta": "auto"
                        },
                        "left": null
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": null,
                        "verticalAlignment": null
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "## THE PINNACLE OF MOTORSPORT SINCE 1950",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ]
        ]
    },
    "is_discarded": false,
    "created_at": "2025-04-06T08:07:17.891256+00:00"
}
```
Response 4/Variant 3:
```json
{
    "id": "76a5310a-f2a9-4fc6-8f10-33eff0f03d39",
    "slide_id": "24a8fac0-f9f1-4ff7-9567-31cf6837c06d",
    "element_slide": {
        "type": "AI_GENERATED_LAYOUT",
        "elements": [
            [
                {
                    "id": "0c09d088-8a93-4509-94cb-aec601f21c25",
                    "type": "textbox",
                    "subtype": "heading",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": null,
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": null,
                        "verticalAlignment": null
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "# What is Formula 1?",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ],
            [
                {
                    "id": "01dd164c-4c71-4a7f-a0c7-1180e5b5fe34",
                    "type": "container",
                    "subtype": "sections_container",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "0c09d088-8a93-4509-94cb-aec601f21c25",
                            "delta": "auto"
                        },
                        "left": null
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 12,
                        "gridColumnCount": 24
                    },
                    "parent_id": null,
                    "preset_type": "section_simple_card",
                    "elements": [
                        {
                            "id": "b14b9ca0-58ae-4a35-bae2-c24a680a4cec",
                            "type": "container",
                            "subtype": "container_section",
                            "array_index": 0,
                            "row_index": "auto",
                            "relative_position": "auto",
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 2,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "01dd164c-4c71-4a7f-a0c7-1180e5b5fe34",
                            "preset_type": null,
                            "elements": [
                                {
                                    "id": "e24281da-1a14-4c5d-bd19-ac00ab414d96",
                                    "type": "icon",
                                    "subtype": "icon_section_icon",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": "auto",
                                        "width": "auto",
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto"
                                    },
                                    "parent_id": "b14b9ca0-58ae-4a35-bae2-c24a680a4cec",
                                    "preset_type": null,
                                    "content": {
                                        "icon_type": "TABLER_ICON",
                                        "icon_name": "IconEngine",
                                        "icon_color": null
                                    },
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "ed3026de-979b-4ca6-906d-10d778f801e6",
                                    "type": "textbox",
                                    "subtype": "section_body_text",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": "auto",
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "b14b9ca0-58ae-4a35-bae2-c24a680a4cec",
                                    "preset_type": null,
                                    "content": "Formula 1 (F1) is the highest class of international single-seater auto racing, governed by the Fédération Internationale de l'Automobile (FIA).",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                }
                            ],
                            "has_equal_children_width": false
                        },
                        {
                            "id": "e2e34a79-d78f-4de4-b3a2-72318357e51c",
                            "type": "container",
                            "subtype": "container_section",
                            "array_index": 1,
                            "row_index": "auto",
                            "relative_position": "auto",
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 2,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "01dd164c-4c71-4a7f-a0c7-1180e5b5fe34",
                            "preset_type": null,
                            "elements": [
                                {
                                    "id": "bb0a531e-cb73-4869-8269-7fcaf85ca62a",
                                    "type": "icon",
                                    "subtype": "icon_section_icon",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": "auto",
                                        "width": "auto",
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto"
                                    },
                                    "parent_id": "e2e34a79-d78f-4de4-b3a2-72318357e51c",
                                    "preset_type": null,
                                    "content": {
                                        "icon_type": "TABLER_ICON",
                                        "icon_name": "IconSpeedboat",
                                        "icon_color": null
                                    },
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "e710e62a-c5d6-41d7-9cb3-a6be4d3d992c",
                                    "type": "textbox",
                                    "subtype": "section_body_text",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": "auto",
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "e2e34a79-d78f-4de4-b3a2-72318357e51c",
                                    "preset_type": null,
                                    "content": "Known for its exceptional speed, cutting-edge technology, dramatic competitions, and a global fanbase that spans across numerous continents worldwide.",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                }
                            ],
                            "has_equal_children_width": false
                        },
                        {
                            "id": "7fe40139-14b4-4ec8-98ae-2fe4d07fb55e",
                            "type": "container",
                            "subtype": "container_section",
                            "array_index": 2,
                            "row_index": "auto",
                            "relative_position": "auto",
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 2,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "01dd164c-4c71-4a7f-a0c7-1180e5b5fe34",
                            "preset_type": null,
                            "elements": [
                                {
                                    "id": "92945045-56b8-4281-ba0f-43d9718030f8",
                                    "type": "icon",
                                    "subtype": "icon_section_icon",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": "auto",
                                        "width": "auto",
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto"
                                    },
                                    "parent_id": "7fe40139-14b4-4ec8-98ae-2fe4d07fb55e",
                                    "preset_type": null,
                                    "content": {
                                        "icon_type": "TABLER_ICON",
                                        "icon_name": "IconRoad",
                                        "icon_color": null
                                    },
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "e92828a5-4082-49e2-86c2-3e945955ad89",
                                    "type": "textbox",
                                    "subtype": "section_body_text",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": "auto",
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "7fe40139-14b4-4ec8-98ae-2fe4d07fb55e",
                                    "preset_type": null,
                                    "content": "A prestigious series of Grand Prix races held on specially designed circuits or public roads in iconic locations worldwide.",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                }
                            ],
                            "has_equal_children_width": false
                        },
                        {
                            "id": "828b530b-2ffa-4b3b-b87f-a526c92a3d52",
                            "type": "container",
                            "subtype": "container_section",
                            "array_index": 3,
                            "row_index": "auto",
                            "relative_position": "auto",
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 2,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "01dd164c-4c71-4a7f-a0c7-1180e5b5fe34",
                            "preset_type": null,
                            "elements": [
                                {
                                    "id": "150ea22d-9e58-46c4-844a-99b871cec6d6",
                                    "type": "icon",
                                    "subtype": "icon_section_icon",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": "auto",
                                        "width": "auto",
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto"
                                    },
                                    "parent_id": "828b530b-2ffa-4b3b-b87f-a526c92a3d52",
                                    "preset_type": null,
                                    "content": {
                                        "icon_type": "TABLER_ICON",
                                        "icon_name": "IconWorld",
                                        "icon_color": null
                                    },
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "18b6b77e-b5b2-4ec0-8fe8-1d8f51918444",
                                    "type": "textbox",
                                    "subtype": "section_body_text",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": "auto",
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "828b530b-2ffa-4b3b-b87f-a526c92a3d52",
                                    "preset_type": null,
                                    "content": "Prestigious races hosted in legendary venues across multiple countries including Monaco, Italy, the United Kingdom, Japan, and the United States.",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                }
                            ],
                            "has_equal_children_width": false
                        },
                        {
                            "id": "0f64a831-da9e-4bc7-8df7-a68d9828bd86",
                            "type": "container",
                            "subtype": "container_section",
                            "array_index": 4,
                            "row_index": "auto",
                            "relative_position": "auto",
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 2,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "01dd164c-4c71-4a7f-a0c7-1180e5b5fe34",
                            "preset_type": null,
                            "elements": [
                                {
                                    "id": "639ffdce-284c-4394-a8e7-adca2b435970",
                                    "type": "icon",
                                    "subtype": "icon_section_icon",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": "auto",
                                        "width": "auto",
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto"
                                    },
                                    "parent_id": "0f64a831-da9e-4bc7-8df7-a68d9828bd86",
                                    "preset_type": null,
                                    "content": {
                                        "icon_type": "TABLER_ICON",
                                        "icon_name": "IconBuildingFactory",
                                        "icon_color": null
                                    },
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "bf0b010b-a79b-4963-a500-106c461b7bd4",
                                    "type": "textbox",
                                    "subtype": "section_body_text",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": "auto",
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "0f64a831-da9e-4bc7-8df7-a68d9828bd86",
                                    "preset_type": null,
                                    "content": "Features elite constructors (teams) like Ferrari, Mercedes, Red Bull Racing, and McLaren, all competing vigorously to become World Champions.",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                }
                            ],
                            "has_equal_children_width": false
                        },
                        {
                            "id": "3f320526-8fe7-4281-a489-5b6160738f4c",
                            "type": "container",
                            "subtype": "container_section",
                            "array_index": 5,
                            "row_index": "auto",
                            "relative_position": "auto",
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 2,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "01dd164c-4c71-4a7f-a0c7-1180e5b5fe34",
                            "preset_type": null,
                            "elements": [
                                {
                                    "id": "f16f2824-a609-49ca-a6ba-e47acc299638",
                                    "type": "icon",
                                    "subtype": "icon_section_icon",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": "auto",
                                        "width": "auto",
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto"
                                    },
                                    "parent_id": "3f320526-8fe7-4281-a489-5b6160738f4c",
                                    "preset_type": null,
                                    "content": {
                                        "icon_type": "TABLER_ICON",
                                        "icon_name": "IconTrophy",
                                        "icon_color": null
                                    },
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "8449b11c-c2d1-40b2-815d-fa4eb054efc7",
                                    "type": "textbox",
                                    "subtype": "section_body_text",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": "auto",
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "3f320526-8fe7-4281-a489-5b6160738f4c",
                                    "preset_type": null,
                                    "content": "Each competitive season consists of two prestigious championships:\n- Drivers' Championship awarded to the most successful individual driver\n- Constructors' Championship awarded to the highest-performing team",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                }
                            ],
                            "has_equal_children_width": false
                        }
                    ],
                    "has_equal_children_width": true,
                    "number_of_first_row_elements": 3,
                    "section_type": "icon"
                }
            ],
            [
                {
                    "id": "3c8b6804-888e-4283-89e4-8a9d0163eefe",
                    "type": "container",
                    "subtype": "image_container",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "01dd164c-4c71-4a7f-a0c7-1180e5b5fe34",
                            "delta": "auto"
                        },
                        "left": null
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24
                    },
                    "parent_id": null,
                    "preset_type": "image_basic",
                    "elements": [
                        {
                            "id": "b27c4bea-bde5-4c1e-b8ce-ee065c4370a7",
                            "type": "image",
                            "subtype": "top_level_image",
                            "array_index": 0,
                            "row_index": 0,
                            "relative_position": null,
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 2,
                                "gridColumnCount": "auto",
                                "crop": "auto"
                            },
                            "parent_id": "3c8b6804-888e-4283-89e4-8a9d0163eefe",
                            "preset_type": null,
                            "content": {
                                "image_type": "PLACEHOLDER_IMAGE",
                                "mime_type": "image/svg+xml",
                                "image_url": null,
                                "asset_id": null,
                                "original_image_height": null,
                                "original_image_width": null
                            },
                            "image_settings": "auto"
                        }
                    ],
                    "has_equal_children_width": false
                }
            ]
        ]
    },
    "is_discarded": false,
    "created_at": "2025-04-06T08:07:21.916204+00:00"
}
```
Response 5/Variant 4:
```json
{
    "id": "1f4f73db-74a5-43d4-9d21-bcdbe3d23ff8",
    "slide_id": "24a8fac0-f9f1-4ff7-9567-31cf6837c06d",
    "element_slide": {
        "type": "AI_GENERATED_LAYOUT",
        "elements": [
            [
                {
                    "id": "a173dffe-4acc-46e6-8026-6a346e4e4136",
                    "type": "textbox",
                    "subtype": "heading",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": null,
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": 24,
                        "horizontalAlignment": null,
                        "verticalAlignment": null
                    },
                    "parent_id": null,
                    "preset_type": "textbox_basic",
                    "content": "# What is Formula 1?",
                    "prose_mirror_content": null,
                    "background": {
                        "fill": null,
                        "outline": null
                    }
                }
            ],
            [
                {
                    "id": "6a257bbf-bcce-45ab-8153-de9240a920b9",
                    "type": "container",
                    "subtype": "image_container",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "a173dffe-4acc-46e6-8026-6a346e4e4136",
                            "delta": "auto"
                        },
                        "left": null
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 2,
                        "gridColumnCount": "auto"
                    },
                    "parent_id": null,
                    "preset_type": "image_basic",
                    "elements": [
                        {
                            "id": "627b027e-4cd3-41ae-bb18-f4c7c3e4ccb5",
                            "type": "image",
                            "subtype": "top_level_image",
                            "array_index": 0,
                            "row_index": 0,
                            "relative_position": null,
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 2,
                                "gridColumnCount": "auto",
                                "crop": "auto"
                            },
                            "parent_id": "6a257bbf-bcce-45ab-8153-de9240a920b9",
                            "preset_type": null,
                            "content": {
                                "image_type": "USER_UPLOADED",
                                "mime_type": "image/png",
                                "image_url": "https://api.getalai.com/storage/v1/object/public/all_images/de2b0172-4672-4e6e-b42d-33284854fd82/presentations/1bf10b24-122f-4ed0-9d26-13f8d5959521/slide_generation_images/59ba3786-bbe6-46e9-96b9-343c0dfb5295",
                                "asset_id": null,
                                "original_image_height": null,
                                "original_image_width": null
                            },
                            "image_settings": "auto"
                        }
                    ],
                    "has_equal_children_width": false
                },
                {
                    "id": "b3e1f6d0-1674-4078-a99c-83c85a52acdc",
                    "type": "container",
                    "subtype": "timeline",
                    "array_index": null,
                    "row_index": null,
                    "relative_position": {
                        "top": {
                            "element_id": "a173dffe-4acc-46e6-8026-6a346e4e4136",
                            "delta": "auto"
                        },
                        "left": {
                            "element_id": "6a257bbf-bcce-45ab-8153-de9240a920b9",
                            "delta": "auto"
                        }
                    },
                    "dimensions": {
                        "widthFraction": null,
                        "minHeight": "auto",
                        "manualHeight": null,
                        "height": null,
                        "width": null,
                        "paddingHorizontal": "auto",
                        "paddingVertical": "auto",
                        "shouldRecalculate": false,
                        "minGridColumnCount": 18,
                        "gridColumnCount": "auto"
                    },
                    "parent_id": null,
                    "preset_type": "timeline_basic",
                    "elements": [
                        {
                            "id": "ccd3bb25-642f-48cf-b253-6a8b916d00d3",
                            "type": "container",
                            "subtype": "timeline_event",
                            "array_index": 0,
                            "row_index": 1,
                            "relative_position": null,
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 12,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "b3e1f6d0-1674-4078-a99c-83c85a52acdc",
                            "preset_type": null,
                            "elements": [
                                {
                                    "id": "f43d2d9e-91ad-4aff-9178-36e09b6a355c",
                                    "type": "icon",
                                    "subtype": "timeline_event_icon",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": "auto",
                                        "width": "auto",
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto"
                                    },
                                    "parent_id": "ccd3bb25-642f-48cf-b253-6a8b916d00d3",
                                    "preset_type": null,
                                    "content": {
                                        "icon_type": "TABLER_ICON",
                                        "icon_name": "IconRacetrack",
                                        "icon_color": null
                                    },
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "7c74a529-d1c7-4384-915d-96d21bc21c2e",
                                    "type": "textbox",
                                    "subtype": "timeline_heading_text",
                                    "array_index": 1,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "ccd3bb25-642f-48cf-b253-6a8b916d00d3",
                                    "preset_type": null,
                                    "content": "Definition",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "83afdfbd-320a-46b5-b315-10d068bb730e",
                                    "type": "textbox",
                                    "subtype": "timeline_body_text",
                                    "array_index": 2,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "ccd3bb25-642f-48cf-b253-6a8b916d00d3",
                                    "preset_type": null,
                                    "content": "Formula 1 is the highest class of international single-seater auto racing, governed by the Fédération Internationale de l'Automobile (FIA).",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                }
                            ],
                            "has_equal_children_width": false,
                            "event_index": 0
                        },
                        {
                            "id": "6ac1fa45-2432-4b40-bbb2-70588fd1d2dd",
                            "type": "ui_only",
                            "subtype": "timeline_line",
                            "array_index": 1,
                            "row_index": 0,
                            "relative_position": null,
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": "auto",
                                "width": "auto",
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 2,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "b3e1f6d0-1674-4078-a99c-83c85a52acdc",
                            "preset_type": null
                        },
                        {
                            "id": "8e942599-9f2f-4229-8c25-b6cabb46408c",
                            "type": "container",
                            "subtype": "timeline_event",
                            "array_index": 2,
                            "row_index": 2,
                            "relative_position": null,
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 12,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "b3e1f6d0-1674-4078-a99c-83c85a52acdc",
                            "preset_type": null,
                            "elements": [
                                {
                                    "id": "482ea707-ac30-4906-a8c6-d6d4b045d6b7",
                                    "type": "icon",
                                    "subtype": "timeline_event_icon",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": "auto",
                                        "width": "auto",
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto"
                                    },
                                    "parent_id": "8e942599-9f2f-4229-8c25-b6cabb46408c",
                                    "preset_type": null,
                                    "content": {
                                        "icon_type": "TABLER_ICON",
                                        "icon_name": "IconFlag",
                                        "icon_color": null
                                    },
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "66378e92-12b6-4d19-aeb5-25473a5ff117",
                                    "type": "textbox",
                                    "subtype": "timeline_heading_text",
                                    "array_index": 1,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "8e942599-9f2f-4229-8c25-b6cabb46408c",
                                    "preset_type": null,
                                    "content": "Racing Events",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "6dcb9938-b57d-48f9-b552-3a228c0ab277",
                                    "type": "textbox",
                                    "subtype": "timeline_body_text",
                                    "array_index": 2,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "8e942599-9f2f-4229-8c25-b6cabb46408c",
                                    "preset_type": null,
                                    "content": "A series of Grand Prix races held on specially designed circuits or public roads worldwide in countries like Monaco, Italy, UK, Japan, and the US.",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                }
                            ],
                            "has_equal_children_width": false,
                            "event_index": 1
                        },
                        {
                            "id": "1ff66a54-724a-4f6d-9a8b-1f646cc47c78",
                            "type": "container",
                            "subtype": "timeline_event",
                            "array_index": 3,
                            "row_index": 3,
                            "relative_position": null,
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 12,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "b3e1f6d0-1674-4078-a99c-83c85a52acdc",
                            "preset_type": null,
                            "elements": [
                                {
                                    "id": "f79e1778-a7f9-49d4-83b7-57e40ca78870",
                                    "type": "icon",
                                    "subtype": "timeline_event_icon",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": "auto",
                                        "width": "auto",
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto"
                                    },
                                    "parent_id": "1ff66a54-724a-4f6d-9a8b-1f646cc47c78",
                                    "preset_type": null,
                                    "content": {
                                        "icon_type": "TABLER_ICON",
                                        "icon_name": "IconCar",
                                        "icon_color": null
                                    },
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "10d6d423-3655-417b-8850-c2a2d42e186f",
                                    "type": "textbox",
                                    "subtype": "timeline_heading_text",
                                    "array_index": 1,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "1ff66a54-724a-4f6d-9a8b-1f646cc47c78",
                                    "preset_type": null,
                                    "content": "Teams",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "4f95f3ae-2506-4389-9a07-c7d32240e3ce",
                                    "type": "textbox",
                                    "subtype": "timeline_body_text",
                                    "array_index": 2,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "1ff66a54-724a-4f6d-9a8b-1f646cc47c78",
                                    "preset_type": null,
                                    "content": "Features constructors like Ferrari, Mercedes, Red Bull Racing, and McLaren competing for World Championship titles.",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                }
                            ],
                            "has_equal_children_width": false,
                            "event_index": 2
                        },
                        {
                            "id": "db530be0-782d-4064-85cf-be48af12a8bd",
                            "type": "container",
                            "subtype": "timeline_event",
                            "array_index": 4,
                            "row_index": 4,
                            "relative_position": null,
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 12,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "b3e1f6d0-1674-4078-a99c-83c85a52acdc",
                            "preset_type": null,
                            "elements": [
                                {
                                    "id": "37ead336-60ca-40c7-9fdc-2c3d639068db",
                                    "type": "icon",
                                    "subtype": "timeline_event_icon",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": "auto",
                                        "width": "auto",
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto"
                                    },
                                    "parent_id": "db530be0-782d-4064-85cf-be48af12a8bd",
                                    "preset_type": null,
                                    "content": {
                                        "icon_type": "TABLER_ICON",
                                        "icon_name": "IconTrophy",
                                        "icon_color": null
                                    },
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "afa08647-9709-4b3a-979d-6619e98e6754",
                                    "type": "textbox",
                                    "subtype": "timeline_heading_text",
                                    "array_index": 1,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "db530be0-782d-4064-85cf-be48af12a8bd",
                                    "preset_type": null,
                                    "content": "Championships",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "ce27644b-431d-49d6-8199-bc006be01869",
                                    "type": "textbox",
                                    "subtype": "timeline_body_text",
                                    "array_index": 2,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "db530be0-782d-4064-85cf-be48af12a8bd",
                                    "preset_type": null,
                                    "content": "Each season consists of a Drivers' Championship for individual drivers and a Constructors' Championship for teams.",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                }
                            ],
                            "has_equal_children_width": false,
                            "event_index": 3
                        },
                        {
                            "id": "cfa23f76-36b0-40d3-9004-0b23f1587b01",
                            "type": "container",
                            "subtype": "timeline_event",
                            "array_index": 5,
                            "row_index": 5,
                            "relative_position": null,
                            "dimensions": {
                                "widthFraction": null,
                                "minHeight": "auto",
                                "manualHeight": null,
                                "height": null,
                                "width": null,
                                "paddingHorizontal": "auto",
                                "paddingVertical": "auto",
                                "shouldRecalculate": false,
                                "minGridColumnCount": 12,
                                "gridColumnCount": "auto"
                            },
                            "parent_id": "b3e1f6d0-1674-4078-a99c-83c85a52acdc",
                            "preset_type": null,
                            "elements": [
                                {
                                    "id": "07dfdc43-b0c6-4bad-b97c-fa74bc21d720",
                                    "type": "icon",
                                    "subtype": "timeline_event_icon",
                                    "array_index": 0,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": "auto",
                                        "width": "auto",
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto"
                                    },
                                    "parent_id": "cfa23f76-36b0-40d3-9004-0b23f1587b01",
                                    "preset_type": null,
                                    "content": {
                                        "icon_type": "TABLER_ICON",
                                        "icon_name": "IconWorld",
                                        "icon_color": null
                                    },
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "a3cba73e-f782-4e81-91c0-683507b77079",
                                    "type": "textbox",
                                    "subtype": "timeline_heading_text",
                                    "array_index": 1,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "cfa23f76-36b0-40d3-9004-0b23f1587b01",
                                    "preset_type": null,
                                    "content": "Global Appeal",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                },
                                {
                                    "id": "b8e50a5a-8538-4b9b-a621-f86fdc7de07b",
                                    "type": "textbox",
                                    "subtype": "timeline_body_text",
                                    "array_index": 2,
                                    "row_index": "auto",
                                    "relative_position": null,
                                    "dimensions": {
                                        "widthFraction": null,
                                        "minHeight": "auto",
                                        "manualHeight": null,
                                        "height": null,
                                        "width": null,
                                        "paddingHorizontal": "auto",
                                        "paddingVertical": "auto",
                                        "shouldRecalculate": false,
                                        "minGridColumnCount": 2,
                                        "gridColumnCount": "auto",
                                        "horizontalAlignment": null,
                                        "verticalAlignment": null
                                    },
                                    "parent_id": "cfa23f76-36b0-40d3-9004-0b23f1587b01",
                                    "preset_type": null,
                                    "content": "Known for its speed, cutting-edge technology, dramatic racing action, and a passionate global fanbase spanning multiple continents.",
                                    "prose_mirror_content": null,
                                    "background": {
                                        "fill": null,
                                        "outline": null
                                    }
                                }
                            ],
                            "has_equal_children_width": false,
                            "event_index": 4
                        }
                    ],
                    "has_equal_children_width": false,
                    "num_events": 5,
                    "direction": "vertical",
                    "orientation": "alternating",
                    "content_type": "heading_and_description",
                    "preset_styles": {
                        "type": "timeline_basic",
                        "body_alignment": "start",
                        "start_marker_style": null,
                        "end_marker_style": null,
                        "event_visual_element": "icon",
                        "icon_color": "red"
                    }
                }
            ]
        ]
    },
    "is_discarded": false,
    "created_at": "2025-04-06T08:07:22.999914+00:00"
}
```

## Set Active Variant
API: https://alai-standalone-backend.getalai.com/set-active-variant <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
```json
{
    "slide_id": "24a8fac0-f9f1-4ff7-9567-31cf6837c06d",
    "variant_id": "85604d00-b5f4-4346-8746-5dd69c29c31a"
}
```
Response:
```json
{
    "success": true,
    "slide_id": "24a8fac0-f9f1-4ff7-9567-31cf6837c06d",
    "active_variant_id": "85604d00-b5f4-4346-8746-5dd69c29c31a"
}
```

## Update Slide Entity
API: https://alai-standalone-backend.getalai.com/update-slide-entity <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body: The same thing should be done as done in first update slie entity, but this time for this slide

## Set Slide Status
API: https://alai-standalone-backend.getalai.com/set-slide-status <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body: The same thing should be done as done in first set slide status, but this time for this slide

## Pick Slide Variant
API:   https://alai-standalone-backend.getalai.com/pick-slide-variant <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body: The same thing should be done as done in first pick slide variant, but this time for this slide

### Do this procedure for remaining slides, in this case 3 slides are remaining.
1. Do create and stream slide variants
2. Update slide entity
3. Set slide status
4. Pick slide variant

## Make the presentation shareable
API: https://alai-standalone-backend.getalai.com/upsert-presentation-share <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
```json
{
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521"
}
```
Response:
```json
"Tcgjw-HGR2-SI_7w0mjOXw"
```

## Export presentation to PDF
API: https://alai-standalone-backend.getalai.com/export-presentation-to-pdf <br />
Method: POST <br />
Header: 
```json
{
   Authorization: Bearer {access_token}
} 
```
Body:
```json
{
    "presentation_id": "1bf10b24-122f-4ed0-9d26-13f8d5959521",
    "filename": "The_great_presentation.pdf",
    "scale": 1
}
```
Response: The PDF File