window.STUDY_GUIDE_DATA = {
  title: "SurgPrep Student Surgical Knowledge Cheatsheet",
  subtitle: "Screen-first study guide for anatomy, contraindications, approaches, complications, and surgeon-style case questions.",
  parts: {
    a: {
      id: "a",
      label: "Part A",
      title: "Common ASC Operations",
      description: "Start here for the ASC-heavy operations students are most likely to encounter and be questioned on early.",
      featuredIntro: "These featured ASC operations should be the first cases students can explain out loud before branching into the full specialty sections.",
      specialties: [
        {
          id: "general-surgery",
          name: "General Surgery",
          description: "Abdominal wall and biliary cases where anatomy, urgency, and operative planning come up often."
        },
        {
          id: "gi-endoscopy",
          name: "GI / Endoscopy",
          description: "High-yield endoscopic procedures with anatomic landmarks, indications, and risk awareness."
        },
        {
          id: "colorectal",
          name: "Colorectal",
          description: "Perianal and gluteal disease processes tied to anatomy, wound care, and recurrence risk."
        },
        {
          id: "plastic-surgery",
          name: "Plastic Surgery",
          description: "Breast and body contour procedures where markings, blood supply, and soft tissue judgment matter."
        },
        {
          id: "foot-ankle-podiatry",
          name: "Foot and Ankle / Podiatry",
          description: "Forefoot and hindfoot cases emphasizing joint anatomy, alignment, fixation, and postop risks."
        }
      ],
      featuredOperations: [
        "lap-open-bilateral-inguinal-hernia",
        "incarcerated-inguinal-hernia-mesh",
        "lap-open-cholecystectomy-ioc",
        "colonoscopy-biopsy-polypectomy",
        "egd-biopsy-polypectomy-balloon-dilation"
      ]
    },
    b: {
      id: "b",
      label: "Part B",
      title: "Wider Surgery Focus",
      description: "Version 1 keeps Part B intentionally light so students can master the ASC-first foundation before the guide expands.",
      placeholders: [
        {
          name: "Broader General Surgery Review",
          note: "Future expansion for bowel obstruction, appendectomy, and more complex hernia decision-making."
        },
        {
          name: "Advanced GI and Endoscopy",
          note: "Placeholder for ERCP, advanced therapeutic endoscopy, and anatomy-heavy upper GI review."
        },
        {
          name: "Expanded Plastics and Soft Tissue",
          note: "Future section for reduction, reconstruction, and additional excision planning."
        },
        {
          name: "Broader Ortho and Podiatry",
          note: "Reserved for fracture patterns, tendon work, and more hardware-focused foot and ankle cases."
        }
      ]
    },
    c: {
      id: "c",
      label: "Part C",
      title: "Regional Anatomy",
      description: "Region-first foot and ankle anatomy review built for surgical orientation, layering, and oral questioning.",
      intro: "Use these cards to study the foot and ankle by named surgical region, extending above the ankle so the malleolar areas make sense in context.",
      regions: [
        {
          id: "dorsum-foot",
          name: "Dorsum of Foot",
          summary: "Best for orienting extensor tendons, superficial neurovascular structures, and the tarsometatarsal and metatarsal skeleton from above.",
          orientationLandmarks: [
            "Ankle joint line and extensor retinacula",
            "Talonavicular region and navicular tuberosity",
            "Bases and shafts of the metatarsals",
            "First web space and dorsalis pedis pulse point"
          ],
          bonesJoints: [
            "Talus neck and head continue into the navicular and medial column distally.",
            "Cuneiforms and cuboid support the tarsometatarsal joints and the proximal metatarsals.",
            "The first through fifth metatarsals and metatarsophalangeal joints should be mentally tracked from medial to lateral."
          ],
          tendonsRetinacula: [
            "Tibialis anterior, extensor hallucis longus, and extensor digitorum longus cross the anterior ankle under the extensor retinacula.",
            "Peroneus tertius may appear laterally and is easy to forget during orientation questions.",
            "The extensor retinacula matter because they maintain tendon position at the ankle and can define exposure planes."
          ],
          arteriesVeins: [
            "The anterior tibial artery becomes the dorsalis pedis artery across the dorsum of the foot.",
            "The arcuate and dorsal metatarsal vessels help explain bleeding risk during dorsal exposure.",
            "The dorsal venous arch is superficial and worth recognizing during incision planning."
          ],
          nerves: [
            "The deep fibular nerve travels with dorsalis pedis and is especially high yield in the first web space.",
            "The superficial fibular nerve supplies much of the dorsal cutaneous sensation.",
            "Sural branches can matter laterally near the fifth metatarsal and lateral dorsal foot."
          ],
          surgicalCautions: [
            "Do not lose the relationship between dorsalis pedis and the deep fibular nerve during dorsal dissection.",
            "Dorsal incisions can create stiffness and scar sensitivity if tendon and retinacular handling is rough.",
            "The tarsometatarsal region is anatomy-dense, so dorsal exposure questions often blend bone, tendon, and nerve knowledge together."
          ]
        },
        {
          id: "plantar-foot",
          name: "Plantar Foot",
          summary: "Best for understanding weight-bearing layers, plantar fascia mechanics, flexor tendons, and the layered medial and lateral plantar neurovascular anatomy.",
          orientationLandmarks: [
            "Heel pad and calcaneal tuberosity",
            "Medial and lateral longitudinal arch concepts",
            "Plantar aponeurosis from heel toward toes",
            "Metatarsal heads and forefoot pressure zones"
          ],
          bonesJoints: [
            "The calcaneus forms the heel foundation and anchors the plantar fascia proximally.",
            "The midfoot and forefoot bones support the longitudinal and transverse arches under load.",
            "Metatarsal heads, sesamoids beneath the first ray, and phalanges matter for plantar pressure and gait questions."
          ],
          tendonsRetinacula: [
            "The plantar fascia is a defining structure and often the first thing students should mention.",
            "Flexor hallucis longus and flexor digitorum longus become clinically important as they move distally into the foot.",
            "The intrinsic plantar muscles are layered and help distinguish superficial versus deeper plantar dissection."
          ],
          arteriesVeins: [
            "The posterior tibial artery divides into medial and lateral plantar branches after the tarsal tunnel.",
            "The plantar arterial arch explains why forefoot dissection can still bleed briskly even when the incision feels distal.",
            "Plantar venous structures are less visually obvious than dorsal veins but still matter with deep exposure."
          ],
          nerves: [
            "The tibial nerve divides into medial and lateral plantar nerves in the plantar/tarsal tunnel region.",
            "Digital nerves in the forefoot are vulnerable during plantar and bunion-related discussions.",
            "Plantar sensation questions often distinguish medial plantar from lateral plantar distribution."
          ],
          surgicalCautions: [
            "The plantar foot is unforgiving because painful scars and weight-bearing problems linger.",
            "Layer confusion is common here; keep fascia, intrinsic muscles, tendons, and neurovascular branches mentally separate.",
            "Incision planning matters because plantar skin and load-bearing tissue do not behave like the dorsum."
          ]
        },
        {
          id: "medial-foot-ankle",
          name: "Medial Foot and Medial Ankle",
          summary: "Best for the medial malleolus, tarsal tunnel, deltoid-ligament side of the ankle, and the posteromedial tendon and neurovascular relationships.",
          orientationLandmarks: [
            "Medial malleolus and distal tibia above the ankle joint",
            "Navicular tuberosity and sustentaculum tali region",
            "Tarsal tunnel behind the medial malleolus",
            "Posteromedial ankle groove and retinacular structures"
          ],
          bonesJoints: [
            "The distal tibia and medial malleolus frame the medial ankle and often extend the study region above the joint.",
            "The talus, navicular, and sustentaculum tali are common medial-side landmarks.",
            "The talonavicular and subtalar relationships matter when the medial ankle and hindfoot are discussed together."
          ],
          tendonsRetinacula: [
            "From anterior to posterior, students should know the rough order around the medial malleolus: tibialis posterior, flexor digitorum longus, posterior tibial artery and veins, tibial nerve, flexor hallucis longus.",
            "The flexor retinaculum forms the roof of the tarsal tunnel.",
            "Tibialis posterior dysfunction questions often start with this region because of its role in arch support."
          ],
          arteriesVeins: [
            "The posterior tibial artery passes behind the medial malleolus and then divides into plantar branches.",
            "Posterior tibial veins travel with the artery and matter during deeper posteromedial dissection.",
            "Knowing where the posterior tibial pulse is found helps anchor the whole region."
          ],
          nerves: [
            "The tibial nerve is the major named nerve in this region and is central to tarsal-tunnel questions.",
            "Medial calcaneal branches can be clinically relevant depending on the level of dissection.",
            "Distal branching into medial and lateral plantar nerves connects the ankle discussion to plantar-foot anatomy."
          ],
          surgicalCautions: [
            "The tarsal tunnel is crowded, so tendon, artery, vein, and nerve order must stay clear in your head.",
            "Medial malleolar work can extend proximally above the ankle; do not mentally cut the region off at the joint line.",
            "Posterior tibial tendon and tibial nerve injury are high-yield risks when the medial ankle is exposed."
          ]
        },
        {
          id: "lateral-foot-ankle",
          name: "Lateral Foot and Lateral Ankle",
          summary: "Best for the lateral malleolus, distal fibula above the ankle, peroneal tendons, lateral ligament complex, and sural-nerve awareness.",
          orientationLandmarks: [
            "Lateral malleolus and distal fibula above the ankle",
            "Sinus tarsi and lateral subtalar region",
            "Base of the fifth metatarsal",
            "Peroneal tendon groove posterior to the fibula"
          ],
          bonesJoints: [
            "The distal fibula and lateral malleolus frame the lateral ankle and continue proximally above the joint.",
            "The calcaneus, cuboid, and fifth metatarsal are common lateral-foot reference points.",
            "The ankle joint and subtalar joint are often discussed together on the lateral side because exposures can approach both."
          ],
          tendonsRetinacula: [
            "Peroneus longus and brevis travel behind the fibula and are held by the superior and inferior peroneal retinacula.",
            "Peroneus brevis insertion at the fifth metatarsal base is a classic landmark.",
            "The lateral ligament complex, especially ATFL and CFL, is high yield in lateral-ankle discussions."
          ],
          arteriesVeins: [
            "Lateral exposures are less dominated by one named artery than the medial ankle, but branches from the peroneal and dorsalis pedis systems still matter.",
            "Superficial veins can complicate skin-flap handling and lateral incision planning.",
            "Bleeding around the sinus tarsi and lateral hindfoot can still obscure small-field work."
          ],
          nerves: [
            "The sural nerve is the major named sensory nerve students should volunteer on the lateral side.",
            "Superficial fibular branches can become vulnerable more anteriorly on the dorsolateral foot.",
            "Nerve-awareness answers should distinguish lateral-malleolar from dorsolateral-foot risk."
          ],
          surgicalCautions: [
            "The sural nerve and peroneal tendons are the major lateral-ankle injury risks worth mentioning early.",
            "Lateral malleolar anatomy extends above the joint line, so distal fibular orientation matters.",
            "The fifth metatarsal base and peroneus brevis insertion are common exam anchors and can be confused if the lateral column is not visualized well."
          ]
        },
        {
          id: "posterior-ankle-achilles",
          name: "Posterior Ankle / Achilles Region",
          summary: "Best for the Achilles tendon complex, retrocalcaneal region, posterior ankle interval, and how the heel connects to the calf and hindfoot.",
          orientationLandmarks: [
            "Achilles tendon from musculotendinous junction to calcaneal insertion",
            "Posterior calcaneal tuberosity",
            "Retrocalcaneal bursa region",
            "Posterior ankle interval on either side of the Achilles"
          ],
          bonesJoints: [
            "The calcaneus is the key bony anchor because the Achilles inserts on its posterior tuberosity.",
            "The posterior talus and posterior ankle recess matter when impingement or posterior ankle endoscopy is discussed.",
            "The subtalar relationship should stay in mind because posterior hindfoot work can drift toward that joint."
          ],
          tendonsRetinacula: [
            "The Achilles tendon is the star structure and should always be described from calf to insertion.",
            "Plantaris may be discussed as an adjacent but variable structure.",
            "Flexor hallucis longus becomes an important deeper posterior-ankle tendon in advanced hindfoot discussions."
          ],
          arteriesVeins: [
            "Posterior soft-tissue perfusion matters because Achilles-region healing can be difficult.",
            "Smaller posterior vessels are less often named by students, but vascular caution still matters during deep posterior exposure.",
            "Venous congestion and wound-healing problems are clinically relevant around the posterior heel."
          ],
          nerves: [
            "The sural nerve remains relevant posterolaterally.",
            "Tibial nerve structures are deeper and more medial, especially as the discussion approaches the tarsal tunnel.",
            "Students should not collapse posterior-Achilles anatomy into medial-tarsal-tunnel anatomy; they overlap but are not identical."
          ],
          surgicalCautions: [
            "Posterior ankle and Achilles wounds heal slowly, so soft-tissue handling is always worth mentioning.",
            "The sural nerve is a classic posterolateral structure to protect.",
            "When the case extends above the ankle, students should keep the tendon’s length and blood-supply concerns in mind, not just the insertion site."
          ]
        }
      ]
    }
  },
  operations: [
    {
      id: "lap-open-bilateral-inguinal-hernia",
      studyTerms: "TEP TAPP",
      specialtyId: "general-surgery",
      name: "Inguinal Hernia Repair",
      shortReason: "Reference-first review of groin hernia anatomy, incarceration urgency, and how open versus laparoscopic repair plans are chosen.",
      anatomy: [
        "Inguinal canal",
        "Direct versus indirect spaces",
        "Inferior epigastric vessels",
        "Spermatic cord structures or round ligament",
        "Preperitoneal space"
      ],
      contraindications: [
        "Hemodynamic instability requiring abbreviated management",
        "Poor tolerance for laparoscopy or pneumoperitoneum",
        "Contamination or tissue quality issues that may change mesh planning"
      ],
      approaches: [
        "Laparoscopic reduction and repair",
        "Possible conversion to open repair",
        "Mesh reinforcement after viability assessment"
      ],
      complications: [
        "Recurrence",
        "Bleeding",
        "Nerve pain",
        "Bowel injury",
        "Mesh infection"
      ],
      surgeonQuestions: [
        "What is the difference between a direct and indirect inguinal hernia?",
        "How do the inferior epigastric vessels help you classify the hernia?",
        "Why might the surgeon convert from laparoscopic to open?"
      ],
      pearls: [
        "Know why incarceration changes urgency.",
        "Do not confuse skin closure with the actual fascial repair goal."
      ],
      deepModal: {
        summary: "Use this as the parent concept page for the featured groin-hernia case: start with core inguinal anatomy and classification, then compare open and laparoscopic repairs, keeping incarceration as the clinical modifier that most changes urgency, exposure, bowel assessment, and mesh decision-making.",
        quickSnapshot: {
          definition: "An inguinal hernia is a groin hernia involving the inguinal canal region. Students should be able to classify it quickly, explain when incarceration raises urgency, and compare when open versus laparoscopic repair makes the most sense.",
          whyItGetsRepaired: [
            "Pain, bulging, or activity limitation from a symptomatic groin defect.",
            "Nonreducible or incarcerated hernia that raises concern for obstruction or compromised blood flow.",
            "Bilateral disease or recurrent symptoms that need durable repair and mesh-based reinforcement in an appropriate field."
          ],
          anatomyAnchors: [
            "Inferior epigastric vessels",
            "Deep inguinal ring",
            "Hesselbach's triangle",
            "Inguinal canal contents",
            "Preperitoneal space"
          ],
          anatomyMustKnow: [
            "Direct hernias are medial to the inferior epigastric vessels; indirect hernias are lateral and enter through the deep ring.",
            "Hesselbach's triangle is the key anterior landmark for direct inguinal hernias.",
            "The posterior preperitoneal view matters because it explains why laparoscopy covers the whole myopectineal weakness so efficiently."
          ],
          contraindicationsCautions: [
            "Hemodynamic instability can push the team toward abbreviated or more direct operative control.",
            "Poor tolerance for pneumoperitoneum makes laparoscopic repair less attractive.",
            "Contamination, bowel compromise, or questionable viability can change the mesh plan and sometimes the whole reconstruction strategy."
          ],
          surgeonQuestions: [
            "What is the difference between a direct and indirect inguinal hernia?",
            "Why might the surgeon choose open repair instead of laparoscopy?",
            "How does incarceration change urgency and operative thinking?"
          ],
          questionCheck: [
            "Can you distinguish direct from indirect using the inferior epigastric vessels?",
            "Can you explain reducible versus incarcerated versus strangulated?",
            "Can you say when open repair is favored over laparoscopy?",
            "Can you name the high-risk complications worth volunteering to a surgeon?"
          ]
        },
        coreReference: {
          title: "Core Inguinal-Hernia Reference",
          intro: "An inguinal hernia is protrusion of abdominal contents through the myopectineal region of the groin. The high-yield distinction is whether the sac tracks lateral to the inferior epigastric vessels through the deep ring (indirect) or pushes medial to those vessels through Hesselbach's triangle (direct). Students should contrast reducible, incarcerated, and strangulated groin hernias clearly, recognize unilateral versus bilateral disease patterns, and understand that the final operation is driven by symptoms, urgency, anatomy, and field safety.",
          bullets: [
            "Key walls and landmarks: deep ring, superficial ring, inguinal ligament, transversalis fascia, conjoint tendon, pubic tubercle, Cooper's ligament, inferior epigastric vessels, vas deferens or round ligament, and cord structures.",
            "Direct hernias are medial to the inferior epigastric vessels in Hesselbach's triangle; indirect hernias enter through the deep ring lateral to the vessels and can track into the scrotum.",
            "A pantaloon hernia combines direct and indirect components on the same side and matters because the whole myopectineal orifice still needs coverage.",
            "Unilateral hernias affect one groin; bilateral hernias affect both groins and often make a posterior laparoscopic view appealing because both defects can be examined and covered in the same setting.",
            "Reducible means contents can return to the abdomen, incarcerated means the hernia is trapped and nonreducible, and strangulated means blood supply is compromised or bowel viability is threatened, making emergency surgery more urgent.",
            "Why hernias happen: congenital patency of the processus vaginalis can support indirect hernias, while acquired tissue weakness, aging, smoking, chronic cough, constipation, heavy lifting, collagen disorders, obesity, and increased intra-abdominal pressure promote groin-fascial failure.",
            "General indications for repair include symptoms, enlarging bulge, activity limitation, recurrent pain, difficulty reducing the hernia, bilateral disease needing definitive treatment, and urgent repair when incarceration or strangulation is suspected.",
            "Mesh basics: most adult inguinal repairs are tension-free and mesh-based because broad reinforcement lowers recurrence, but mesh choice depends on field cleanliness, tissue quality, contamination risk, and whether bowel compromise changes the reconstruction plan.",
            "Shared complications treatment: be ready to discuss recurrence, hematoma or seroma, wound or mesh infection, chronic groin pain, nerve injury, testicular or cord-related injury, bladder or bowel injury, and postoperative urinary retention.",
            "Symptoms range from intermittent bulge and pressure to painful nonreducible groin mass, nausea, vomiting, or obstructive symptoms when incarceration or strangulation is present.",
            "Incarceration upgrades the conversation from routine defect closure to urgent viability assessment, possible bowel involvement, possible conversion, and more careful mesh judgment if contamination is suspected.",
            "Imaging is often unnecessary for classic reducible hernias, but ultrasound or CT becomes more helpful when the exam is unclear, bowel obstruction is suspected, or the groin mass diagnosis is uncertain."
          ],
          cautionTitle: "Incarceration Shared Modifier",
          cautions: [
            "Ask first whether the contents are reducible, whether the patient has obstructive symptoms, and whether there are signs of strangulation such as severe pain, skin change, systemic toxicity, or bowel ischemia.",
            "Reduction may be straightforward in a routine case but can become technically difficult or unsafe when edema, tight neck, dense chronic scarring, or compromised bowel is present.",
            "Mesh decisions become more nuanced when the field is contaminated, ischemic bowel must be resected, or the viability of reduced contents is questionable."
          ]
        },
        openRepair: {
          title: "Open Inguinal Hernia Repair",
          intro: "Open repair is favored when the patient cannot tolerate pneumoperitoneum, when strangulation or bowel compromise may require direct access, when prior pelvic surgery makes preperitoneal laparoscopy difficult, or when the surgeon needs immediate control of an incarcerated groin hernia through a familiar exposure.",
          bullets: [
            "Typical sequence: incision over the groin, open the external oblique, identify and protect ilioinguinal-region nerves and cord structures, isolate the sac, reduce or open the sac as needed, assess contents, then reinforce the posterior wall or cover the defect with mesh when the field is appropriate.",
            "The classic tension-free open mesh concept is the Lichtenstein repair, where mesh reinforces the inguinal floor with secure medial coverage at the pubic tubercle.",
            "In women and in recurrent or uncertain groin anatomy, the surgeon must stay alert for occult femoral defects and overall myopectineal coverage.",
            "Open repair allows direct handling of a chronically incarcerated sac, direct bowel viability assessment through the groin incision, and easier extension if bowel resection or contamination changes the plan.",
            "Major open pitfalls: missing a femoral component, inadequate medial mesh overlap, nerve entrapment, cord injury, hematoma, testicular vascular compromise, and chronic postoperative groin pain."
          ],
          oralPearls: [
            "When asked why open was chosen, connect the answer to urgency, prior surgery, anesthesia tolerance, difficult reduction, or the need for direct tactile assessment.",
            "If mesh is questioned, answer with field quality: clean field supports mesh-based tension-free repair; gross contamination or bowel compromise may push the surgeon toward tissue repair or staged reconstruction."
          ]
        },
        laparoscopicRepair: {
          title: "Laparoscopic Inguinal Hernia Repair",
          intro: "Laparoscopic repair treats the groin from the posterior preperitoneal view and is especially useful for bilateral hernias and many recurrent hernias after prior open repair. The two core approaches are TEP, which stays outside the peritoneal cavity, and TAPP, which enters the abdomen and then opens the peritoneum to reach the preperitoneal plane.",
          bullets: [
            "Basic access concept: students should picture safe abdominal entry, insufflation when needed, and trocar placement that gives triangulation toward the groin without crowding the instruments.",
            "Trocar concept at a student level: one camera port establishes the view and additional working ports allow dissection, sac reduction, and mesh positioning; exact site varies by surgeon and by TEP versus TAPP setup.",
            "High-yield posterior landmarks: inferior epigastric vessels, Cooper's ligament, pubic symphysis, vas deferens, gonadal vessels, iliopubic tract, and the full myopectineal orifice.",
            "The surgeon must respect the triangle of doom, where major iliac vessels run, and the triangle of pain, where lateral nerves are vulnerable to fixation injury and chronic pain.",
            "A major laparoscopic advantage is broad mesh coverage of both direct and indirect spaces and easy treatment of bilateral defects through the same access pattern.",
            "Incarcerated hernias are still possible laparoscopically, but dense adhesions, difficult reduction, suspected ischemic bowel, perforation risk, or uncontrolled bleeding can force conversion to open repair.",
            "Common reasons to convert: inability to safely reduce contents, poor visualization, prior surgery with adhesions, concern for strangulation or bowel injury, or inability to create a safe preperitoneal plane.",
            "Laparoscopic pitfalls include bladder injury, bowel injury, vascular injury, seroma, recurrence from poor overlap, and chronic pain from tack placement near nerves."
          ],
          oralPearls: [
            "If asked why laparoscopy is attractive here, lead with bilateral disease, posterior view of all defects, less wound morbidity, and faster recovery in selected patients.",
            "If asked when laparoscopy becomes a bad idea, mention hemodynamic instability, inability to tolerate insufflation, dense hostile abdomen, and unstable incarcerated bowel requiring direct open control."
          ]
        },
        resources: {
          title: "Visual and External Resources",
          intro: "These are worth opening alongside the modal when you want a visual refresher or a more formal source behind the key talking points.",
          embeddedVisual: {
            title: "Embedded Anatomy Visual",
            imageUrl: "https://teachmeanatomy.info/wp-content/uploads/The-Inguinal-Canal.png",
            alt: "Labeled inguinal canal anatomy diagram showing deep ring, superficial ring, and surrounding structures.",
            caption: "Use this anatomy visual to rehearse direct versus indirect orientation and to anchor where the inferior epigastric vessels sit relative to the defect.",
            fallbackUrl: "https://teachmeanatomy.info/abdomen/areas/inguinal-canal/",
            fallbackLabel: "Open the TeachMeAnatomy inguinal canal visual reference"
          },
          links: [
            {
              label: "TeachMeAnatomy: Inguinal Canal",
              url: "https://teachmeanatomy.info/abdomen/areas/inguinal-canal/",
              note: "Clear boundary diagrams and direct versus indirect orientation."
            },
            {
              label: "NCBI StatPearls: Open Inguinal Hernia Repair",
              url: "https://www.ncbi.nlm.nih.gov/books/NBK459309/",
              note: "Open repair anatomy, indications, complications, and clinical significance."
            },
            {
              label: "NCBI StatPearls: Laparoscopic Inguinal Hernia Repair",
              url: "https://www.ncbi.nlm.nih.gov/books/NBK430826/",
              note: "Posterior anatomy, TEP versus TAPP, and triangle of pain or doom review."
            },
            {
              label: "ACS Patient Education: Adult Inguinal and Femoral Groin Hernia Repair",
              url: "https://www.facs.org/for-patients/the-day-of-your-surgery/adult-inguinal-and-femoral-groin-hernia-repair/",
              note: "Quick comparison of open versus laparoscopic options and emergency warning signs."
            },
            {
              label: "SAGES Patient Information: Inguinal Hernia Repair",
              url: "https://www.sages.org/publications/patient-information/inguinal-hernia-repair-surgery-patient-information-from-sages/",
              note: "Accessible minimally invasive overview with patient-facing explanation of repair choices."
            },
            {
              label: "PubMed / HerniaSurge International Guidelines for Groin Hernia Management",
              url: "https://pubmed.ncbi.nlm.nih.gov/29330835/",
              note: "Foundational guideline source for modern groin-hernia management principles."
            }
          ],
          visuals: [
            "Review a direct-versus-indirect anatomy diagram until you can point to the inferior epigastric vessels and classify the defect instantly.",
            "Study a posterior laparoscopic myopectineal-orifice image so the mesh coverage concept makes sense spatially, not just verbally.",
            "Pair the ACS and SAGES pages with the anatomy diagram to connect anatomy, symptoms, and operative approach selection."
          ]
        },
        examBlock: {
          title: "High-Density Exam and Oral Questions",
          intro: "Use this block for rapid-fire self-testing after you have read the reference sections.",
          questions: [
            "Define inguinal hernia, incarceration, and strangulation in one clean answer.",
            "How do the inferior epigastric vessels distinguish direct from indirect inguinal hernias?",
            "What borders define Hesselbach's triangle?",
            "Why is a bilateral groin hernia a common reason to favor a laparoscopic posterior repair?",
            "What is the difference between TEP and TAPP?",
            "Name the key structures in the triangle of doom and explain why fixation there is dangerous.",
            "Name the triangle of pain and explain the chronic-pain consequence of poor fixation placement.",
            "What findings make an incarcerated hernia more worrisome for strangulation?",
            "Why might a surgeon convert an incarcerated laparoscopic hernia repair to open?",
            "When is mesh attractive, and what field conditions make mesh use less straightforward?",
            "What are the important nerves and cord-related structures at risk in open repair?",
            "Why is medial mesh overlap at the pubic tubercle important for recurrence prevention?",
            "What postoperative complications should you volunteer if asked for the major risks?",
            "How would you explain the difference between a direct, indirect, femoral, and pantaloon groin hernia?",
            "If the surgeon asks what the real operative goal is, answer in terms of defect reduction, viability assessment, and durable coverage of the myopectineal weakness."
          ]
        }
      }
    },
    {
      id: "incarcerated-inguinal-hernia-mesh",
      specialtyId: "general-surgery",
      name: "Incarcerated Inguinal Hernia Repair with Mesh",
      shortReason: "Treats a nonreducible inguinal hernia and reinforces the defect to lower recurrence risk.",
      anatomy: [
        "Inguinal ligament",
        "External and internal rings",
        "Hesselbach triangle",
        "Cord structures",
        "Hernia sac neck"
      ],
      contraindications: [
        "Gross contamination that may alter mesh use",
        "Ischemic bowel needing broader operative management",
        "Patient instability that changes elective reconstruction choices"
      ],
      approaches: [
        "Open inguinal exploration",
        "Reduction of incarcerated contents",
        "Mesh reinforcement when the field is appropriate"
      ],
      complications: [
        "Recurrence",
        "Chronic groin pain",
        "Hematoma",
        "Seroma",
        "Mesh infection"
      ],
      surgeonQuestions: [
        "What makes an inguinal hernia incarcerated versus strangulated?",
        "Which nerves are at risk in open inguinal repair?",
        "When would mesh use become less attractive?"
      ],
      pearls: [
        "Be ready to discuss urgency and bowel viability.",
        "Remember that nerve awareness matters for postop pain."
      ]
    },
    {
      id: "umbilical-hernia",
      specialtyId: "general-surgery",
      name: "Umbilical Hernia Repair",
      shortReason: "Closes a fascial defect at the umbilicus to reduce bulging, pain, and future incarceration risk.",
      anatomy: [
        "Umbilical stalk",
        "Linea alba",
        "Fascial defect edges",
        "Preperitoneal tissue"
      ],
      contraindications: [
        "Uncontrolled infection risk",
        "Patient factors that make elective timing unsafe",
        "Field conditions that may alter mesh versus primary closure planning"
      ],
      approaches: [
        "Primary fascial suture repair",
        "Open mesh repair when indicated",
        "Occasional laparoscopic repair in selected patients"
      ],
      complications: [
        "Seroma",
        "Recurrence",
        "Infection",
        "Wound problems"
      ],
      surgeonQuestions: [
        "Which layer actually needs to be repaired?",
        "Why might mesh be considered for some umbilical hernias?"
      ],
      pearls: [
        "Focus on the fascia, not just the cosmetic umbilical skin.",
        "Know that defect size influences repair strategy."
      ]
    },
    {
      id: "open-hernia-repair",
      specialtyId: "general-surgery",
      name: "Open Hernia Repair",
      shortReason: "Repairs a hernia through an open approach when direct access, patient factors, or anatomy make it the preferred strategy.",
      anatomy: [
        "Fascial defect margins",
        "Hernia sac",
        "Adjacent neurovascular structures",
        "Layered abdominal wall anatomy"
      ],
      contraindications: [
        "Patient instability that changes the operative objective",
        "Poor tissue or contamination that may limit reinforcement choices",
        "Unoptimized wound healing risk"
      ],
      approaches: [
        "Open exposure of the defect",
        "Reduction of hernia contents",
        "Primary closure or mesh reinforcement"
      ],
      complications: [
        "Recurrence",
        "Bleeding",
        "Seroma",
        "Infection",
        "Chronic pain"
      ],
      surgeonQuestions: [
        "What tissue layer actually fails in a hernia?",
        "Why might an open approach be chosen over laparoscopic repair?"
      ],
      pearls: [
        "Open repair is an approach category, not one single operation.",
        "Students should name the defect and the reinforcement plan clearly."
      ]
    },
    {
      id: "lap-open-cholecystectomy-ioc",
      studyTerms: "CBD CVS",
      specialtyId: "general-surgery",
      name: "Laparoscopic or Open Cholecystectomy with Possible Intraoperative Cholangiogram",
      shortReason: "Removes the gallbladder for symptomatic gallbladder disease while evaluating biliary anatomy when needed.",
      anatomy: [
        "Gallbladder fundus, body, and neck",
        "Cystic duct",
        "Cystic artery",
        "Common bile duct",
        "Calot triangle"
      ],
      contraindications: [
        "Instability that changes timing or operative extent",
        "Severe inflammation that may force an alternate strategy",
        "Anatomy too unclear for safe progress without bailout planning"
      ],
      approaches: [
        "Standard laparoscopic cholecystectomy",
        "Possible intraoperative cholangiogram",
        "Possible conversion to open procedure"
      ],
      complications: [
        "Bile duct injury",
        "Bleeding",
        "Bile leak",
        "Retained stone issues",
        "Infection"
      ],
      surgeonQuestions: [
        "What structures define Calot triangle?",
        "Why is the critical view of safety important?",
        "Why might a cholangiogram be performed?"
      ],
      pearls: [
        "Do not casually confuse the cystic duct with the common bile duct.",
        "Safe identification matters more than speed."
      ]
    },
    {
      id: "colonoscopy-biopsy-polypectomy",
      specialtyId: "gi-endoscopy",
      name: "Colonoscopy with Possible Biopsy / Possible Polypectomy",
      shortReason: "Evaluates the colon for screening, bleeding, symptoms, and lesions while allowing tissue sampling or polyp removal.",
      anatomy: [
        "Rectum",
        "Sigmoid colon",
        "Descending colon",
        "Transverse colon",
        "Ascending colon",
        "Cecum"
      ],
      contraindications: [
        "Concern for perforation risk",
        "Acute instability or poor prep that makes the exam unsafe or low value",
        "Patient factors that limit sedation safety"
      ],
      approaches: [
        "Diagnostic colonoscopy",
        "Targeted biopsy",
        "Polypectomy when indicated"
      ],
      complications: [
        "Perforation",
        "Bleeding",
        "Missed lesions",
        "Post-polypectomy issues"
      ],
      surgeonQuestions: [
        "What is the order of the colonic segments?",
        "Why is the cecum an important landmark?",
        "What risks rise once polypectomy is performed?"
      ],
      pearls: [
        "Be able to trace the scope path from rectum to cecum.",
        "Know the procedure can stay diagnostic or become therapeutic."
      ]
    },
    {
      id: "egd-biopsy-polypectomy-balloon-dilation",
      specialtyId: "gi-endoscopy",
      name: "Esophagogastroduodenoscopy with Possible Biopsy / Possible Polypectomy / Possible Balloon Dilation",
      shortReason: "Evaluates and treats upper GI pathology involving the esophagus, stomach, and duodenum.",
      anatomy: [
        "Esophagus",
        "Gastroesophageal junction",
        "Stomach regions",
        "Pylorus",
        "Duodenal bulb",
        "Second portion of the duodenum"
      ],
      contraindications: [
        "Unsafe airway or sedation conditions",
        "Concern for perforation with dilation",
        "Patient instability that changes the plan"
      ],
      approaches: [
        "Diagnostic EGD",
        "Biopsy or polypectomy",
        "Balloon dilation for narrowing when indicated"
      ],
      complications: [
        "Bleeding",
        "Perforation",
        "Aspiration",
        "Post-dilation injury"
      ],
      surgeonQuestions: [
        "What structures are visualized during EGD?",
        "What is the difference between the GE junction and the pylorus?",
        "Why does dilation change the risk profile?"
      ],
      pearls: [
        "Students should be able to state the scope path in order.",
        "Keep upper GI landmarks mentally separated and precise."
      ]
    },
    {
      id: "hemorrhoidectomy",
      specialtyId: "colorectal",
      name: "Hemorrhoidectomy",
      shortReason: "Removes symptomatic hemorrhoidal tissue causing pain, bleeding, prolapse, or hygiene problems.",
      anatomy: [
        "Anal canal",
        "Internal versus external hemorrhoids",
        "Dentate line",
        "Hemorrhoidal vascular cushions"
      ],
      contraindications: [
        "Active severe anorectal inflammation",
        "Unoptimized bleeding risk",
        "Patient factors that may change timing or technique"
      ],
      approaches: [
        "Excisional hemorrhoidectomy",
        "Open or closed technique depending on surgeon preference"
      ],
      complications: [
        "Bleeding",
        "Pain",
        "Urinary retention",
        "Anal stenosis",
        "Infection"
      ],
      surgeonQuestions: [
        "What is the dentate line and why does it matter?",
        "Why are internal and external hemorrhoids experienced differently?"
      ],
      pearls: [
        "Dentate line knowledge helps explain postoperative pain differences.",
        "Respect for anorectal anatomy prevents oversimplified answers."
      ]
    },
    {
      id: "fistulectomy",
      specialtyId: "colorectal",
      name: "Fistulectomy",
      shortReason: "Treats an anal fistula by removing or opening the tract to reduce recurrent infection and drainage.",
      anatomy: [
        "Anal canal",
        "Internal and external openings",
        "Intersphincteric space",
        "External sphincter and internal sphincter"
      ],
      contraindications: [
        "Complex fistula anatomy where continence risk changes the plan",
        "Active severe inflammation obscuring the tract",
        "Poor wound healing conditions"
      ],
      approaches: [
        "Fistulectomy",
        "Fistulotomy in selected cases",
        "Seton-based staged management in more complex anatomy"
      ],
      complications: [
        "Recurrence",
        "Bleeding",
        "Delayed healing",
        "Continence issues"
      ],
      surgeonQuestions: [
        "Why does sphincter involvement matter so much?",
        "What is the difference between fistulotomy and fistulectomy?"
      ],
      pearls: [
        "Continence preservation is part of the surgical reasoning.",
        "Do not describe all fistulas as simple or interchangeable."
      ]
    },
    {
      id: "gluteal-soft-tissue-neoplasm-excision",
      specialtyId: "colorectal",
      name: "Gluteal Infected Soft Tissue Neoplasm Excision",
      shortReason: "Removes an infected gluteal soft tissue lesion to control symptoms, infection, and pathologic uncertainty.",
      anatomy: [
        "Gluteal soft tissue layers",
        "Subcutaneous tissue",
        "Nearby fascial planes",
        "Local vascular supply"
      ],
      contraindications: [
        "Uncontrolled systemic instability",
        "Extent of infection requiring broader source control planning",
        "Need for further characterization before definitive closure decisions"
      ],
      approaches: [
        "Open excision of the lesion",
        "Debridement of infected tissue when needed",
        "Layered closure or wound management based on contamination"
      ],
      complications: [
        "Bleeding",
        "Persistent infection",
        "Wound breakdown",
        "Recurrence"
      ],
      surgeonQuestions: [
        "Why might infected soft tissue change closure planning?",
        "What do you need to know about surrounding tissue planes before excision?"
      ],
      pearls: [
        "Infection and mass excision together often make wound strategy part of the case discussion.",
        "Students should avoid assuming every soft tissue lesion is simple."
      ]
    },
    {
      id: "pilonidal-cystectomy",
      specialtyId: "colorectal",
      name: "Pilonidal Cystectomy",
      shortReason: "Removes chronic pilonidal disease and sinus tracts to reduce recurrent drainage, pain, and infection.",
      anatomy: [
        "Gluteal cleft",
        "Midline pits",
        "Subcutaneous sinus tract patterns"
      ],
      contraindications: [
        "Acute inflammation that may change timing or closure choice",
        "Poor wound healing environment",
        "Patient factors that make recurrence risk especially high"
      ],
      approaches: [
        "Excision with open healing",
        "Excision with closure depending on the operative plan",
        "Off-midline closure strategies in selected cases"
      ],
      complications: [
        "Recurrence",
        "Dehiscence",
        "Infection",
        "Delayed healing"
      ],
      surgeonQuestions: [
        "Why do pilonidal cases recur?",
        "Why might some surgeons avoid a midline closure?"
      ],
      pearls: [
        "Moisture, friction, and hair burden matter to recurrence.",
        "Wound strategy is part of the operation, not an afterthought."
      ]
    },
    {
      id: "breast-augmentation-periareolar-lift",
      specialtyId: "plastic-surgery",
      name: "Bilateral Preserve Breast Augmentation with Periareolar Lift",
      shortReason: "Improves breast volume and nipple-areolar position while balancing shape, soft tissue handling, and cosmetic symmetry.",
      anatomy: [
        "Breast envelope",
        "Nipple-areolar complex",
        "Pectoralis region",
        "Inframammary fold",
        "Breast blood supply"
      ],
      contraindications: [
        "Poor soft tissue quality for the plan",
        "Smoking or healing risk factors",
        "Infection or patient factors making implant surgery unsafe"
      ],
      approaches: [
        "Implant augmentation",
        "Periareolar lift",
        "Pocket choice based on surgeon planning and anatomy"
      ],
      complications: [
        "Asymmetry",
        "Hematoma",
        "Infection",
        "Capsular contracture",
        "Nipple perfusion problems"
      ],
      surgeonQuestions: [
        "Why does nipple-areolar blood supply matter?",
        "What is the purpose of adding a lift to augmentation?"
      ],
      pearls: [
        "Cosmetic cases still demand precise anatomy answers.",
        "Symmetry and perfusion are both core priorities."
      ]
    },
    {
      id: "bilateral-brachioplasty",
      specialtyId: "plastic-surgery",
      name: "Bilateral Brachioplasty",
      shortReason: "Removes excess upper arm soft tissue to improve contour and function while protecting nearby neurovascular structures.",
      anatomy: [
        "Upper arm skin and subcutaneous tissue",
        "Medial arm contour",
        "Brachial neurovascular bundle location",
        "Lymphatic drainage considerations"
      ],
      contraindications: [
        "Poor healing risk or uncontrolled lymphedema concerns",
        "Active infection",
        "Patient expectations not aligned with scar tradeoffs"
      ],
      approaches: [
        "Longitudinal skin excision",
        "Contour tailoring with layered closure",
        "Drain use depending on surgeon preference"
      ],
      complications: [
        "Seroma",
        "Wound dehiscence",
        "Asymmetry",
        "Hypertrophic scarring",
        "Sensory changes"
      ],
      surgeonQuestions: [
        "Why is scar placement a major counseling point?",
        "What important structures need protection along the medial arm?"
      ],
      pearls: [
        "Aesthetic contour and scar burden are always linked in brachioplasty.",
        "Students should know the case is not just skin trimming."
      ]
    },
    {
      id: "ankle-subtalar-syndesmosis-endoscopic-repair",
      specialtyId: "foot-ankle-podiatry",
      name: "Endoscopic Ankle and Subtalar Joint Resection of Syndesmosis / Repair",
      shortReason: "Addresses painful or unstable ankle-hindfoot pathology with minimally invasive visualization and syndesmotic treatment planning.",
      anatomy: [
        "Ankle joint",
        "Subtalar joint",
        "Distal tibiofibular syndesmosis",
        "Talus",
        "Calcaneus"
      ],
      contraindications: [
        "Severe instability or fracture pattern needing open exposure",
        "Poor soft tissue conditions",
        "Anatomy not suitable for endoscopic access"
      ],
      approaches: [
        "Endoscopic joint visualization",
        "Resection or debridement as planned",
        "Syndesmotic repair or stabilization when indicated"
      ],
      complications: [
        "Persistent pain",
        "Nerve irritation",
        "Instability",
        "Incomplete correction",
        "Infection"
      ],
      surgeonQuestions: [
        "What does the syndesmosis connect?",
        "How do the ankle and subtalar joints differ functionally?"
      ],
      pearls: [
        "Students should separate ankle motion from subtalar inversion-eversion concepts.",
        "Syndesmotic stability is a big reason this case gets technical fast."
      ]
    },
    {
      id: "first-mtp-swanson-implant",
      specialtyId: "foot-ankle-podiatry",
      name: "Total Swanson Silastic Implant First Metatarsophalangeal Joint",
      shortReason: "Addresses painful first MTP joint degeneration while attempting to preserve motion with implant arthroplasty.",
      anatomy: [
        "First metatarsal head",
        "Base of proximal phalanx",
        "First metatarsophalangeal joint",
        "Sesamoids"
      ],
      contraindications: [
        "Bone stock or alignment issues that make the implant a poor choice",
        "Infection",
        "Patient demands not suited to implant longevity concerns"
      ],
      approaches: [
        "Open first MTP exposure",
        "Resection and implant placement",
        "Joint balancing and closure"
      ],
      complications: [
        "Implant failure",
        "Persistent pain",
        "Synovitis",
        "Malalignment",
        "Stiffness"
      ],
      surgeonQuestions: [
        "What motion normally occurs at the first MTP joint?",
        "Why do the sesamoids matter around the first ray?"
      ],
      pearls: [
        "This is an implant arthroplasty concept, not a simple bunion correction.",
        "Know that first ray mechanics affect gait."
      ]
    },
    {
      id: "lisfranc-fracture-repair",
      studyTerms: "TMT",
      specialtyId: "foot-ankle-podiatry",
      name: "Lisfranc Fracture Repair",
      shortReason: "Stabilizes a midfoot injury to restore alignment and protect long-term foot function.",
      anatomy: [
        "Tarsometatarsal joints",
        "Lisfranc ligament",
        "Medial cuneiform",
        "Base of the second metatarsal",
        "Midfoot arch"
      ],
      contraindications: [
        "Soft tissue swelling severe enough to delay definitive fixation",
        "Open contamination requiring staged management",
        "Medical instability"
      ],
      approaches: [
        "Open reduction internal fixation",
        "Possible primary arthrodesis in selected patterns",
        "Temporary stabilization depending on injury and swelling"
      ],
      complications: [
        "Post-traumatic arthritis",
        "Loss of reduction",
        "Nonunion",
        "Hardware problems",
        "Chronic pain"
      ],
      surgeonQuestions: [
        "Where is the Lisfranc ligament?",
        "Why is the second metatarsal base such an important landmark?"
      ],
      pearls: [
        "Midfoot alignment matters for load transfer.",
        "A subtle Lisfranc injury can be easy to underestimate."
      ]
    },
    {
      id: "bunionectomy",
      studyTerms: "MTP",
      specialtyId: "foot-ankle-podiatry",
      name: "Bunionectomy (Different Types)",
      shortReason: "Corrects hallux valgus deformity to improve pain, alignment, and first-ray function.",
      anatomy: [
        "First metatarsal",
        "First metatarsophalangeal joint",
        "Hallux",
        "Sesamoids"
      ],
      contraindications: [
        "Poor healing environment",
        "Procedure selection mismatch for the deformity pattern",
        "Infection or severe vascular compromise"
      ],
      approaches: [
        "Distal osteotomy",
        "Proximal correction",
        "Soft tissue balancing",
        "Other bunion correction types based on severity"
      ],
      complications: [
        "Recurrence",
        "Malalignment",
        "Nonunion",
        "Joint stiffness",
        "Transfer pain"
      ],
      surgeonQuestions: [
        "What is hallux valgus?",
        "Why do sesamoids matter in bunion surgery?",
        "Why is bunionectomy not one single procedure?"
      ],
      pearls: [
        "Students should say which bunion correction concept they mean.",
        "Alignment and first-ray mechanics are more important than memorizing one technique name."
      ]
    }
  ],
  operationModalEnhancements: {
    "incarcerated-inguinal-hernia-mesh": {
      whatItIs: "An urgent groin-hernia operation focused on reducing trapped contents, checking viability, and reinforcing the inguinal floor when the field safely allows mesh.",
      whyItIsDone: [
        "Relieve a nonreducible groin hernia before bowel obstruction or ischemia worsens.",
        "Evaluate trapped contents directly and decide whether contamination or bowel compromise changes the repair plan.",
        "Lower recurrence risk with durable reinforcement when field conditions are appropriate."
      ],
      resources: {
        embeddedVisual: {
          title: "Inguinal Canal Orientation",
          imageUrl: "https://teachmeanatomy.info/wp-content/uploads/The-Inguinal-Canal.png",
          alt: "Labeled inguinal canal anatomy diagram.",
          caption: "Use this visual to rehearse direct versus indirect orientation before thinking through incarceration and mesh decisions.",
          fallbackUrl: "https://teachmeanatomy.info/abdomen/areas/inguinal-canal/",
          fallbackLabel: "Open the TeachMeAnatomy inguinal canal reference"
        },
        links: [
          {
            label: "TeachMeAnatomy: Inguinal Canal",
            url: "https://teachmeanatomy.info/abdomen/areas/inguinal-canal/",
            note: "Anatomic refresher for the groin, rings, and canal contents."
          },
          {
            label: "ACS Patient Education: Adult Inguinal and Femoral Groin Hernia Repair",
            url: "https://www.facs.org/for-patients/the-day-of-your-surgery/adult-inguinal-and-femoral-groin-hernia-repair/",
            note: "Good for urgency language and repair comparisons."
          }
        ]
      }
    },
    "umbilical-hernia": {
      whatItIs: "A repair of an umbilical fascial defect, usually through an open approach, with primary closure or mesh reinforcement depending on defect size and field conditions.",
      whyItIsDone: [
        "Treat pain, bulging, or cosmetic deformity from a fascial defect at the umbilicus.",
        "Reduce risk of incarceration as the defect enlarges or becomes harder to reduce.",
        "Restore fascial continuity rather than simply closing skin."
      ],
      resources: {
        links: [
          {
            label: "TeachMeSurgery: Umbilical Hernia",
            url: "https://teachmesurgery.com/general/small-bowel/umbilical-hernia/",
            note: "Useful overview of presentation, anatomy, and repair logic."
          },
          {
            label: "Cleveland Clinic: Umbilical Hernia",
            url: "https://my.clevelandclinic.org/health/diseases/umbilical-hernia",
            note: "Clear symptom and defect-language refresher."
          }
        ]
      }
    },
    "open-hernia-repair": {
      whatItIs: "A direct open exposure of a hernia defect so the surgeon can reduce contents, define the fascial weakness, and choose primary closure or mesh reinforcement.",
      whyItIsDone: [
        "Gain direct access when the defect or tissue planes are better handled through an open incision.",
        "Treat a hernia in patients or situations where laparoscopy is a poor fit.",
        "Allow tactile assessment of the sac, fascial edges, and surrounding tissue."
      ],
      resources: {
        links: [
          {
            label: "TeachMeSurgery: Abdominal Hernia Overview",
            url: "https://teachmesurgery.com/general/small-bowel/abdominal-hernia/",
            note: "Broad hernia framework for thinking about wall defects and repair goals."
          }
        ]
      }
    },
    "lap-open-cholecystectomy-ioc": {
      whatItIs: "Gallbladder removal through a laparoscopic-first approach, with possible cholangiogram or open conversion if anatomy, inflammation, or safety demands it.",
      whyItIsDone: [
        "Treat symptomatic gallstones, biliary colic, cholecystitis, or other gallbladder disease.",
        "Clarify biliary anatomy with intraoperative cholangiography when the ductal picture needs confirmation.",
        "Prioritize safe identification of the cystic structures before division."
      ],
      resources: {
        embeddedVisual: {
          title: "Biliary System Diagram",
          imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Biliary%20system%20new.svg",
          alt: "Illustration of the biliary tree and gallbladder anatomy.",
          caption: "Helpful for orienting the cystic duct, common hepatic duct, common bile duct, and gallbladder neck before discussing the critical view of safety.",
          fallbackUrl: "https://commons.wikimedia.org/wiki/File:Biliary_system_new.svg",
          fallbackLabel: "Open the biliary system diagram"
        },
        links: [
          {
            label: "TeachMeSurgery: Cholecystitis and Gallbladder Disease",
            url: "https://teachmesurgery.com/hpb/gall-bladder/cholecystitis/",
            note: "Useful for disease context and operative decision-making."
          },
          {
            label: "SAGES Patient Information: Laparoscopic Gallbladder Surgery",
            url: "https://www.sages.org/publications/patient-information/patient-information-for-laparoscopic-gallbladder-surgery-from-sages/",
            note: "Good quick comparison of standard lap chole concepts."
          }
        ]
      }
    },
    "colonoscopy-biopsy-polypectomy": {
      whatItIs: "A lower endoscopic examination that can stay diagnostic or become therapeutic once biopsy or polypectomy is performed.",
      whyItIsDone: [
        "Screen for polyps or cancer and evaluate bleeding, anemia, or bowel symptoms.",
        "Sample lesions with biopsy when tissue diagnosis is needed.",
        "Remove polyps endoscopically before they progress."
      ],
      resources: {
        embeddedVisual: {
          title: "Colon Anatomy Diagram",
          imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Colon%20%28anatomy%29.svg",
          alt: "Diagram of the colon with major segments labeled.",
          caption: "Use this to mentally trace the scope path from rectum to cecum and rehearse the major colonic segments in order.",
          fallbackUrl: "https://commons.wikimedia.org/wiki/File:Colon_(anatomy).svg",
          fallbackLabel: "Open the colon anatomy diagram"
        },
        links: [
          {
            label: "NIDDK: Colonoscopy",
            url: "https://www.niddk.nih.gov/health-information/diagnostic-tests/colonoscopy",
            note: "Clear explanation of why and how colonoscopy is performed."
          }
        ]
      }
    },
    "egd-biopsy-polypectomy-balloon-dilation": {
      whatItIs: "An upper endoscopic procedure used to inspect the esophagus, stomach, and proximal duodenum while allowing biopsy, lesion removal, or dilation of a narrowing.",
      whyItIsDone: [
        "Evaluate upper-GI symptoms such as dysphagia, bleeding, pain, or reflux-related pathology.",
        "Obtain tissue diagnosis or remove selected lesions during the same session.",
        "Dilate a narrowing when the lumen needs to be safely widened."
      ],
      resources: {
        embeddedVisual: {
          title: "Upper GI Orientation Diagram",
          imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Tractus%20intestinalis%20duodenum.svg",
          alt: "Digestive tract diagram with the duodenum highlighted.",
          caption: "Helpful for rehearsing the scope path and keeping the esophagus, stomach, pylorus, and duodenum mentally separated.",
          fallbackUrl: "https://commons.wikimedia.org/wiki/File:Tractus_intestinalis_duodenum.svg",
          fallbackLabel: "Open the upper GI orientation diagram"
        },
        links: [
          {
            label: "NIDDK: Upper GI Endoscopy",
            url: "https://www.niddk.nih.gov/health-information/diagnostic-tests/upper-gi-endoscopy",
            note: "Student-friendly overview of indications, scope path, and procedure flow."
          },
          {
            label: "Wikimedia Commons: Regions of Stomach",
            url: "https://commons.wikimedia.org/wiki/File:Regions_of_stomach.svg",
            note: "Extra anatomy reference for stomach-region vocabulary."
          }
        ]
      }
    },
    "hemorrhoidectomy": {
      whatItIs: "Excision of symptomatic hemorrhoidal tissue with careful attention to the dentate line, anoderm, and postoperative pain tradeoffs.",
      whyItIsDone: [
        "Treat bleeding, prolapse, pain, or hygiene problems from advanced hemorrhoidal disease.",
        "Remove tissue that has failed office-based or conservative management.",
        "Preserve function while avoiding stenosis and unnecessary tissue loss."
      ],
      resources: {
        embeddedVisual: {
          title: "Anal Canal Anatomy",
          imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Anatomy%20of%20the%20anal%20canal.png",
          alt: "Anatomy diagram of the anal canal.",
          caption: "Best used to rehearse the dentate line, internal versus external regions, and why pain patterns differ across that boundary.",
          fallbackUrl: "https://commons.wikimedia.org/wiki/File:Anatomy_of_the_anal_canal.png",
          fallbackLabel: "Open the anal canal anatomy image"
        },
        links: [
          {
            label: "TeachMeSurgery: Haemorrhoids",
            url: "https://teachmesurgery.com/general/anorectal/haemorrhoids/",
            note: "Quick disease-context refresher with anatomy relevance."
          }
        ]
      }
    },
    "fistulectomy": {
      whatItIs: "Excision of a fistula tract with the central surgical challenge being disease clearance while preserving continence-related anatomy.",
      whyItIsDone: [
        "Remove a chronic fistula tract that drains, recurs, or causes recurrent infection.",
        "Define sphincter involvement because continence preservation is part of the operation's logic.",
        "Treat disease that often begins with a prior anorectal abscess."
      ],
      resources: {
        embeddedVisual: {
          title: "Anal Canal Orientation",
          imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Anatomy%20of%20the%20anal%20canal.png",
          alt: "Anatomy diagram of the anal canal and surrounding structures.",
          caption: "Use this as a basic orientation tool before thinking through tract direction and sphincter involvement.",
          fallbackUrl: "https://commons.wikimedia.org/wiki/File:Anatomy_of_the_anal_canal.png",
          fallbackLabel: "Open the anal canal anatomy image"
        },
        links: [
          {
            label: "TeachMeSurgery: Anal Fistula",
            url: "https://teachmesurgery.com/general/anorectal/anal-fistula/",
            note: "Useful refresher on tract origin, classification, and operative aims."
          }
        ]
      }
    },
    "gluteal-soft-tissue-neoplasm-excision": {
      whatItIs: "An excision of a gluteal soft-tissue lesion complicated by infection, inflammation, tissue-plane judgment, and wound-strategy decisions.",
      whyItIsDone: [
        "Remove symptomatic diseased tissue while preserving useful margins and soft-tissue coverage.",
        "Control infection or chronic inflammatory burden around the lesion.",
        "Plan closure based on contamination, dead space, and the local gluteal soft-tissue envelope."
      ],
      resources: {
        links: [
          {
            label: "TeachMeAnatomy: Gluteal Region",
            url: "https://teachmeanatomy.info/lower-limb/areas/gluteal-region/",
            note: "Region refresher for soft-tissue planes and deeper gluteal structures."
          }
        ]
      }
    },
    "pilonidal-cystectomy": {
      whatItIs: "An excision of chronic pilonidal disease focused on removing sinus tracts while minimizing recurrence, wound tension, and problematic midline healing.",
      whyItIsDone: [
        "Treat recurrent drainage, pain, or infection in the natal cleft.",
        "Remove chronic sinus tracts and inflamed tissue burden.",
        "Reduce recurrence by coupling excision with better wound strategy and cleft management."
      ],
      resources: {
        links: [
          {
            label: "TeachMeSurgery: Pilonidal Sinus Disease",
            url: "https://teachmesurgery.com/general/anorectal/pilonidal-sinus/",
            note: "Good overview of disease behavior, wound strategies, and recurrence drivers."
          }
        ]
      }
    },
    "breast-augmentation-periareolar-lift": {
      whatItIs: "A cosmetic breast operation combining augmentation with a periareolar lift, so implant planning and nipple-areolar blood-supply awareness have to coexist.",
      whyItIsDone: [
        "Increase breast volume while also improving mild ptosis or areolar position.",
        "Balance implant choice with lift design and soft-tissue support.",
        "Preserve nipple-areolar viability and a durable breast shape."
      ],
      resources: {
        links: [
          {
            label: "TeachMeAnatomy: The Breast",
            url: "https://teachmeanatomy.info/thorax/organs/breast/",
            note: "Useful breast-layer and vascular orientation for cosmetic and reconstructive discussions."
          }
        ]
      }
    },
    "bilateral-brachioplasty": {
      whatItIs: "A body-contour procedure that removes excess upper-arm soft tissue while balancing contour improvement against scar burden and neurovascular safety.",
      whyItIsDone: [
        "Treat upper-arm skin redundancy and contour deformity.",
        "Improve arm shape while planning the scar carefully.",
        "Protect medial-arm structures during dissection and closure."
      ],
      resources: {
        links: [
          {
            label: "TeachMeAnatomy: Cutaneous Innervation of the Upper Limb",
            url: "https://teachmeanatomy.info/upper-limb/nerves/cutaneous-innervation/",
            note: "Helpful for thinking about sensory structures at risk around arm incisions."
          }
        ]
      }
    },
    "ankle-subtalar-syndesmosis-endoscopic-repair": {
      whatItIs: "An endoscopic foot-and-ankle case that blends joint orientation with syndesmotic stability, so students need to separate ankle, subtalar, and distal tibiofibular concepts clearly.",
      whyItIsDone: [
        "Address pain, instability, scar tissue, or pathology in the ankle and subtalar region.",
        "Evaluate or repair syndesmotic structures when distal tibiofibular stability is in question.",
        "Use minimally invasive visualization to work in a tight anatomy-rich region."
      ],
      resources: {
        links: [
          {
            label: "TeachMeAnatomy: The Ankle Joint",
            url: "https://teachmeanatomy.info/lower-limb/joints/ankle-joint/",
            note: "Good refresher on ankle-joint components and stabilizers."
          },
          {
            label: "TeachMeAnatomy: Subtalar Joint",
            url: "https://teachmeanatomy.info/lower-limb/joints/subtalar-joint/",
            note: "Useful for separating subtalar motion from ankle motion."
          }
        ]
      }
    },
    "first-mtp-swanson-implant": {
      whatItIs: "An implant arthroplasty of the first metatarsophalangeal joint intended to address painful degeneration while preserving some motion.",
      whyItIsDone: [
        "Treat advanced first-MTP pain and degenerative change.",
        "Preserve joint motion when fusion is not the selected path.",
        "Balance implant placement with first-ray alignment and sesamoid mechanics."
      ],
      resources: {
        embeddedVisual: {
          title: "First-Ray Sesamoid Orientation",
          imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/SesamoidBonesOfFoot.svg",
          alt: "Diagram showing the sesamoid bones at the distal first metatarsal.",
          caption: "Use this to rehearse why sesamoids matter around the first ray and the first metatarsophalangeal joint.",
          fallbackUrl: "https://commons.wikimedia.org/wiki/File:SesamoidBonesOfFoot.svg",
          fallbackLabel: "Open the first-ray sesamoid diagram"
        },
        links: [
          {
            label: "TeachMeAnatomy: The Foot",
            url: "https://teachmeanatomy.info/lower-limb/areas/foot/",
            note: "Broad foot-orientation refresher for first-ray anatomy."
          }
        ]
      }
    },
    "lisfranc-fracture-repair": {
      whatItIs: "A midfoot stabilization operation centered on restoring tarsometatarsal alignment and protecting long-term arch and load-transfer mechanics.",
      whyItIsDone: [
        "Reduce and stabilize an injury pattern that can be subtle but mechanically devastating.",
        "Protect the midfoot arch and the second-metatarsal keystone relationship.",
        "Limit chronic pain and post-traumatic arthritis by restoring alignment."
      ],
      resources: {
        embeddedVisual: {
          title: "Lisfranc Ligament Diagram",
          imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Lisfranc%20ligaments.jpg",
          alt: "Diagram of the Lisfranc ligament between the medial cuneiform and second metatarsal base.",
          caption: "Helpful for anchoring the second metatarsal base and medial cuneiform relationship before discussing fixation or reduction.",
          fallbackUrl: "https://commons.wikimedia.org/wiki/File:Lisfranc_ligaments.jpg",
          fallbackLabel: "Open the Lisfranc ligament diagram"
        },
        links: [
          {
            label: "TeachMeAnatomy: The Foot",
            url: "https://teachmeanatomy.info/lower-limb/areas/foot/",
            note: "General foot-bone and joint refresher that supports Lisfranc orientation."
          }
        ]
      }
    },
    "bunionectomy": {
      whatItIs: "A hallux-valgus correction operation that may involve bony realignment, soft-tissue balancing, and a procedure choice matched to deformity severity.",
      whyItIsDone: [
        "Correct painful hallux valgus deformity and improve shoe wear and first-ray function.",
        "Realign the first metatarsal-hallux relationship and sesamoid mechanics.",
        "Match the osteotomy or correction concept to the pattern and severity of deformity."
      ],
      resources: {
        embeddedVisual: {
          title: "First-Ray Sesamoid Orientation",
          imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/SesamoidBonesOfFoot.svg",
          alt: "Diagram showing sesamoid anatomy at the first metatarsal head.",
          caption: "Useful for discussing hallux valgus correction because sesamoid position and first-ray alignment are central to the operation.",
          fallbackUrl: "https://commons.wikimedia.org/wiki/File:SesamoidBonesOfFoot.svg",
          fallbackLabel: "Open the first-ray sesamoid diagram"
        },
        links: [
          {
            label: "TeachMeAnatomy: The Foot",
            url: "https://teachmeanatomy.info/lower-limb/areas/foot/",
            note: "Helpful for bone and first-ray orientation."
          }
        ]
      }
    }
  }
};
