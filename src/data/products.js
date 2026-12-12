// src/data/products.js
// LocalTech product catalogue.
//
// TODO: Replace the placeholder image URLs below with your own Cloudinary
// URLs (one per colour/option value). Everything else can stay as-is.
//
// Product structure:
//   id          - unique number
//   handle      - URL slug (used in the address bar / product page link)
//   title       - product name shown on the site
//   description - product description (use \n\n for a new paragraph)
//   price       - base price in ZAR
//   prices      - OPTIONAL: map of option value -> price (for size variants)
//   images      - map of option value -> image URL (use the option value
//                 as the key, or a single label if there are no options)
//   allImages   - OPTIONAL: extra gallery images shown as thumbnails
//   options     - list of options, e.g. { name: "Color", values: [...] }
//   category    - must match a category page (see src/App.js routes)

const products = [
    // =====================
    // Desktop PCs
    // =====================
    {
        id: 79,
        handle: "refurbished-dell-xps-8930-tower-i7-9th-gen-16gb-ddr4-512gb-nvme-nvidia-geforce-rtx-2060-computer",
        title: "REFURBISHED - DELL XPS 8930 TOWER - I7 9TH GEN - 16GB DDR4 - 512GB NVME - NVIDIA GEFORCE RTX 2060 - COMPUTER",
        description: "The Dell XPS 8930 Tower delivers reliable performance for work and play. This refurbished desktop PC features a powerful Intel Core i7 processor, 16GB of DDR4 memory and a fast 512GB NVMe SSD. It also includes an NVIDIA GeForce RTX 2060 graphics card, making it a solid choice for users needing extra power.\n\nCONDITION/GRADE:\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nMAKE:\nDell\n\nMODEL:\nXPS 8930\n\nFORM FACTOR:\nTower\n\nCPU:\nIntel® Core™ i7-9700\n\nGPU:\nNvidia GeForce RTX 2060\n\nRAM:\n16GB DDR4\n\nSSD:\n512GB NVMe Solid-State Drive\n\nGPU Memory:\n6GB GDDR6\n\nMemory Interface:\n192-bit\n\nMemory Bandwidth:\nUp to 336GB/s\n\nNVIDIA CUDA® Cores:\n1920\n\nSystem Interface:\nPCI Express 3.0 x16\n\nIntel® UHD Graphics 630\n\nDisplay:\nNo Monitor\n\nOptical Drive:\nNone\n\nPorts:\n2 x USB 2.0\n6 x USB 3.0\nHeadphone/Microphone combo port\n1 x Display port\n1 x HDMI\n1 x RJ-45\n1 x Type-C\n\nOperating System:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\n\nDELL XPS 8930 TOWER\nPower Cable\n\nWARRANTY:\n\n12 Months",
        price: 10950.00,
        images: {
            "REFURBISHED - DELL XPS 8930 TOWER - I7 9TH GEN - 16GB DDR4 - 512GB NVME - NVIDIA GEFORCE RTX 2060 - COMPUTER": "https://localtechza.co.za/images/Desktop%20PCs/61025338-5641972329-3.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/59957229-5224999687.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/61025338-3069742777.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/61025338-7551954605.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/s-l1600-1.webp"
        ],
        options: [],
        category: "Desktop PCs",
        status: "draft"
    },

    {
        id: 78,
        handle: "dell-pro-slim-qcs1250-i5-14th-gen-16gb-ddr5-512gb-nvme-computer-demo",
        title: "DELL PRO SLIM QCS1250 - I5 14TH GEN - 16GB DDR5 - 512GB NVME - COMPUTER - DEMO",
        description: "The Dell Pro Slim QCS1250, a compact and efficient desktop perfect for modern office environments. This refurbished unit features the latest 14th generation Intel Core i5 processor and speedy DDR5 memory, delivering smooth multitasking and reliable performance for everyday business tasks. With fast NVMe storage, it ensures quick boot times and responsive application launches, making it an ideal choice for those seeking a space-saving yet powerful computing solution.\n\nCONDITION/GRADE\nREFURBISHED GRADE: Demo no box\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nPro Slim QCS1250\n\nFORM FACTOR:\nSlim PC\n\nCPU:\nIntel® Core™ i5 processor 14500\n\nRAM:\n16GB DDR5\n\nSSD:\n512GB NVMe Solid State Drive\n\nGPU:\nIntel® UHD Graphics 770\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS & CONNECTIVITY:\nFront Ports\n2 × USB 2.0\n1 × USB 3.2 Gen 1\n1 × USB-C (Gen 1)\n1 × headset jack\nRear Ports\n2 × USB 2.0\n2 × USB 3.2 Gen 1\n1 x DisplayPort\n1 x HDMI\n1 x RJ-45 Ethernet (1GbE)\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Pro Slim QCS1250\nPower cable\n\nWARRANTY:\nDell ProSupport Warranty: Ending on March 11, 2031",
        price: 14950.00,
        images: {
            "DELL PRO SLIM QCS1250 - I5 14TH GEN - 16GB DDR5 - 512GB NVME - COMPUTER - DEMO": "https://localtechza.co.za/images/Desktop%20PCs/dell-pro-slim-qcs1250-i5-14th-gen-16gb-ddr5-512gb-nvme-computer-demo-3.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/dell-pro-slim-qcs1250-i5-14th-gen-16gb-ddr5-512gb-nvme-computer-demo-1.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/dell-pro-slim-qcs1250-i5-14th-gen-16gb-ddr5-512gb-nvme-computer-demo-2.webp",
        ],
        options: [],
        category: "Desktop PCs"
    },

    {
        id: 63,
        handle: "refurbished-hp-elitedesk-800-g5-mini-pc-i5-9th-gen-16gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP ELITEDESK 800 G5 MINI PC - I5 9TH GEN - 16GB DDR4 - 256GB SSD - COMPUTER",
        description: "The HP EliteDesk 800 G5 Mini PC is a compact, business-class desktop computer designed for professional environments, home offices and everyday computing. Its space-saving design makes it ideal for offices with limited desk space while delivering reliable performance for everyday business applications.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteDesk 800 G5\n\nFORM FACTOR:\nMini PC\n\nCPU:\nIntel® Core™ i5-9400T\n\nRAM:\n16GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nCONNECTIVITY:\nEthernet LAN\n\nPORTS:\n6 x USB 3.0\n1 x Headphone/Microphone combo port\n2 x Display Port\n1 x Type-C\n1 x LAN Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP EliteDesk 800 G5\nPower Unit & Power Cable\n\nWARRANTY:\n12 Months",
        price: 5950.00,
        images: {
            "REFURBISHED - HP ELITEDESK 800 G5 MINI PC - I5 9TH GEN - 16GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g4minipcrefurbished2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hp-elitedesk-800-g4-mini-43259.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hp-800-g3-mini.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g4minipcrefurbished.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g4minipcrefurbished1.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "out"
    },

    {
        id: 62,
        handle: "refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-computer",
        title: "REFURBISHED - MECER JUPITER H610 MINI PC - I3 12TH GEN - 8GB DDR4 - 128GB SSD - COMPUTER",
        description: "The compact powerhouse that brings desktop performance to any space. The Mecer Jupiter H610 mini PC delivers reliable productivity for home offices and professional workstations alike. Powered by a 12th generation Intel Core processor, it handles everyday tasks with ease, while the fast SSD ensures quick boot times and responsive multitasking.\n\n\nREFURBISHED GRADE: Good condition used\n\n\nSPECIFICATIONS:\nBRAND:\nMecer\n\nMODEL:\nJupiter H610\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nIntel® Core™ i3-12100\n\nPROCESSOR SPEED:\n3.30GHz\n\nPROCESSOR CORES – THREADS:\n4 Cores – 8 Threads\n\nMEMORY:\n8GB DDR4\n\nSTORAGE:\n128GB Solid State Drive\n\nGRAPHICS:\nIntel® UHD Graphics 730\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\nWi-Fi\n\nPORTS:\n4 x USB 3.0\n2 x USB 2.0\n2 x Type-C\n1 x Headphone/Microphone\n1 x LAN Port\n2 x Display Port\n1 x HDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\n\nWhat's in the box?\nMecer Jupiter H610\nCharger & Power Cable\n\n\nWARRANTY:\n12 Months",
        price: 4950.00,
        images: {
            "REFURBISHED - MECER JUPITER H610 MINI PC - I3 12TH GEN - 8GB DDR4 - 128GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-computer.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-computer.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-computer-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128g3.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 57,
        handle: "dell-pro-16-plus-pb16250-ultra-5-236v-16gb-ddr5-512gb-nvme-16inch-laptop-new-boxed",
        title: "DELL PRO 16 PLUS PB16250 - ULTRA 5 236V - 16GB DDR5 - 512GB NVME - 16INCH - LAPTOP - NEW BOXED",
        description: "The Dell Pro 16 Plus PB16250 with Intel Core Ultra 5 236V is a powerful mainstream commercial 16-inch laptop designed for modern professionals and hybrid workers. It delivers AI-ready performance and robust features to support productivity and collaboration in business environments.\n\nREFURBISHED GRADE: NEW BOXED\n\nSPECIFICATIONS:\nMAKE:\nDell Pro Plus 16 PC16250\n\nCPU:\nIntel® Core™ Ultra 5 236V\nBase clock ~2.1 GHz\nMax boost frequency up to 4.7 GHz\n8 MB Smart Cache\nAI: OpenVINO™, WindowsML, ONNX RT\n\nCores and Threads:\nTotal Cores: 8\nTotal Threads: 8\n\nRAM:\n16GB LPDDR5x\nSpeed: 8533MHz\n\nSSD:\n512GB NVMe Solid State Drive\n\nGPU:\nIntel® Arc™ 130V GPU\n\nDisplay:\n16inch Full HD+ (1920 × 1200)\nIPS LCD\nAnti-Glare\n300nits Brightness\n45% NTSC\n\nCamera:\nIntegrated webcam\n1920 x 1080 pixels\nFull HD\n30 fps\nPrivacy shutter\n\nConnectivity:\nWireless & Bluetooth\nWi-Fi\nBluetooth\n\nPorts / Expansion:\n2 × Thunderbolt™ 4 (USB-C, DisplayPort Alt Mode + Power Delivery)\n2 × USB-A 3.2 Gen 1\n1 × HDMI 2.1\n1 × combo audio jack\n\nSecurity:\nTPM 2.0 security chip\n\nBattery & Power:\n3-cell, ~55 Wh battery\n65 W USB-C power adapter (ExpressCharge™ capable)\nA 3-cell, 55 Wh battery paired with Dell’s USB-C ExpressCharge™ technology balances all-day productivity with rapid top-ups\n\nOperating System:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDELL PRO PLUS 16 PB16250\nCharger & Power Cable\n\nWARRANTY:\nDell Pro Support (Until April 4, 2029)",
        price: 20500.00,
        images: {
            "DELL PRO 16 PLUS PB16250 - ULTRA 5 236V - 16GB DDR5 - 512GB NVME - 16INCH - LAPTOP - NEW BOXED": "https://localtechza.co.za/images/Laptops/dell-pro-16-plus-pb16250-ultra-5-236v-16gb-ddr5-512gb-nvme-16inch-laptop.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/dell-pro-16-plus-pb16250-ultra-5-236v-16gb-ddr5-512gb-nvme-16inch-lapto2.webp",
            "https://localtechza.co.za/images/Laptops/dell-pro-16-plus-pb16250-ultra-5-236v-16gb-ddr5-512gb-nvme-16inch-lapto3.webp",
            "https://localtechza.co.za/images/Laptops/dell-pro-16-plus-pb16250-ultra-5-236v-16gb-ddr5-512gb-nvme-16inch-lapto4.webp"
        ],
        options: [],
        category: "Laptops"
    },

    {
        id: 23,
        handle: "refurbished-dell-optiplex-3060-mini-tower-i5-8th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - DELL OPTIPLEX 3060 MINI TOWER - I5 8TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The Dell OptiPlex 3060 Mini Tower is a reliable and efficient desktop computer designed for everyday office work and productivity. Powered by an Intel Core i5 processor and equipped with 8GB of DDR4 memory and a 256GB SSD, it offers dependable performance for web browsing, spreadsheets, and general multitasking. Its compact tower design makes it a practical choice for home and business setups.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 3060\n\nFORM FACTOR:\nMini Tower\n\nCPU:\nIntel® Core™ i5-8400\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid-State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nNETWORKING:\nEthernet LAN\n\nCabling technology - 10/100/1000Base-T(X)\n\nPORTS:\n4 x USB 2.0\n4 x USB 3.0\nHeadphone/Microphone combo port\n1 x LAN Port\nHDMI 1.4\nDisplay Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell OptiPlex 3060\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 4950.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 3060 MINI TOWER - I5 8TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Desktop%20PCs/delloptiplex3060minitowerrefurbished1-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/delloptiplex3060minitowerrefurbished2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/delloptiplex3060minitowerrefurbished3.webp"
        ],
        options: [],
        category: "Desktop PCs",
        status: "out"
    },

    {
        id: 21,
        handle: "refurbished-lenovo-thinkcentre-m720s-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - LENOVO THINKCENTRE M720S SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "Introducing a reliable and efficient desktop PC perfect for home or office use. This refurbished Lenovo ThinkCentre delivers solid performance for everyday computing tasks, making it an excellent choice for users seeking value and dependability. With its compact design and powerful internals, it’s ready to handle your productivity needs right out of the box.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nMAKE:\nLenovo\n\nMODEL:\nThinkCentre M720s\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-9400\n\nCPU SPEED:\n2.90GHz\n\nCORES – THREADS:\n6 Cores – 6 Threads\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid-State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nEXPANSION SLOTS:\n1 x PCIe x1\n1 x PCIe x16\n\nDRIVE BAYS:\n1 x 3.5''\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 2.0\n4 x USB 3.0\n1 x DisplayPort\n1 x LAN Port\n1 x Headphone/Microphone combo port\n1 x VGA\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre M720s\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 4950.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M720S SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkcentrem720s.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkcentrem720s-70281e.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkcentrem720srear.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkcentrem720sside.webp"
        ],
        options: [],
        category: "Desktop PCs",
        status: "draft"
    },

    {
        id: 20,
        handle: "refurbished-hp-prodesk-400-g5-sff-i5-8th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP PRODESK 400 G5 SFF - I5 8TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The HP ProDesk 400 G5 SFF is a reliable compact desktop perfect for home offices and small businesses. Powered by an Intel Core i5 processor and equipped with 8GB of RAM and a 256GB SSD, it delivers smooth everyday performance for browsing, documents, and light multitasking. This refurbished unit offers great value for anyone needing a dependable computer without the premium price.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND: HP\n\nMODEL: ProDesk 400 G5\n\nFORM FACTOR: Small Form Factor\n\nCPU: Intel® Core™ i5-8400T\n\nPROCESSOR SPEED: 1.70GHz\n\nCORES – THREADS: 6 Cores – 6 Threads\n\nRAM: 8GB DDR4\n\nSSD: 256GB Solid State Drive\n\nGPU: Intel® UHD Graphics 630\n\nDISPLAY: No Monitor\n\nOPTICAL DRIVE: None\n\nEXPANSION SLOTS:\n1 x PCI Express x16\n\nDRIVE BAYS:\n1 x 3.5\"\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 2.0\n4 x USB 3.0\n1 x Headphone/Microphone combo port\n1 x VGA\n1 x LAN Port\n1 x DisplayPorts\n\nOPERATING SYSTEM: Windows 11 Pro 64 Bit\n\nWhat's in the box?\nHP ProDesk 400 G5\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 4950.00,
        images: {
            "REFURBISHED - HP PRODESK 400 G5 SFF - I5 8TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpprodesk400g5sffrefurbisheddesktop.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hp-prodesk-400-g4-sff-ohne-opt-laufwerk-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/76732177-7561750855.webp",
            "https://localtechza.co.za/images/Mini%20PCs/76732176-4017448670.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "draft"
    },

    {
        id: 18,
        handle: "refurbished-lenovo-v520-i5-7th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - LENOVO V520 - I5 7TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The Lenovo V520 is a reliable desktop PC built for business productivity. Powered by an Intel Core i5 processor and equipped with 8GB of DDR4 memory and a 256GB SSD, it offers smooth performance for everyday tasks, office work, and multitasking. This refurbished unit provides dependable computing at an accessible price point.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS: \nBRAND: \nLenovo\n\nMODEL: \nV520\n\nFORM FACTOR: \nDesktop Tower\n\nPROCESSOR: \nIntel® Core™ i5-7400\n\nPROCESSOR SPEED: \n3.0GHz\n\nPROCESSOR CORES – THREADS: \n4 Cores – 4 Threads\n\nMEMORY: \n8GB DDR4\n\nSTORAGE: \n256GB Solid-State Drive\n\nGRAPHICS: \nIntel® UHD Graphics 630\n\nOPTICAL DRIVE: \nNone\n\nEXPANSION SLOTS: \n1 x PCIe 2.0\n\nDRIVE BAYS: \n1 x 3.5’’ SATA\n\nNETWORKING: \nEthernet LAN\n\nPORTS: \n4 x USB 3.0\n4 x USB 2.0\n1 x HDMI\n1 x VGA\nHeadphone & mic combo\n1 x RJ45\n\nOPERATING SYSTEM: \nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo V520\nPower cable\n\nWARRANTY:\n12 Months",
        price: 4250.00,
        images: {
            "REFURBISHED - LENOVO V520 - I5 7TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovo-v520-i5-7th-gen-8gb-ddr4-256gb-ssd-computer-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovo-v520-i5-7th-gen-8gb-ddr4-256gb-ssd-computer-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovo-v520-i5-7th-gen-8gb-ddr4-256gb-ssd-computer-3.webp"
        ],
        options: [],
        category: "Desktop PCs"
    },

    {
        id: 16,
        handle: "refurbished-dell-precision-3420-i5-6th-gen-8gb-ddr4-256gb-ssd-computer-autocad-workstation",
        title: "REFURBISHED - DELL PRECISION 3420 - I5 6TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER - AUTOCAD WORKSTATION",
        description: "Elevate your professional productivity with the reliable Dell Precision 3420 workstation. This compact Small Form Factor tower is engineered to deliver consistent performance for demanding tasks, making it an ideal choice for AutoCAD and other professional workloads. Featuring a powerful Intel Core i5 processor and speedy SSD storage, this refurbished desktop PC offers the reliability and power you need for your workspace.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nPrecision 3420\n\nFORM FACTOR:\nTower Workstation\n\nPROCESSOR:\nIntel® Core™ i5-6500\n\nPROCESSOR SPEED:\n3.30GHz\n\nPROCESSOR CORES – THREADS:\n4 Cores – 4 Threads\n\nMEMORY:\n8GB DDR4\n\nSTORAGE:\n256GB SSD\n\nGRAPHICS:\nIntel® HD Graphics 530\n\nOPTICAL DRIVE:\nNONE\n\nEXPANSION SLOTS:\n1 x PCI Express x1 (Gen 2.x) slots\n1 x PCI Express x16 (Gen 3.x) slots\n\nDRIVE BAYS:\n1 x 3.5''\n\nNETWORKING:\nEthernet LAN\nCabling technology - 10/100/1000Base-T(X)\n\nPORTS:\nUSB 3.0: 6\nUSB 2.0: 2\nSerial: 1\nHDMI: 1\nDisplay Port: 2\n2 x PS2\nRJ-45\nHeadphone jack\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Precision 3420\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 3950.00,
        images: {
            "REFURBISHED - DELL PRECISION 3420 - I5 6TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER - AUTOCAD WORKSTATION": "https://localtechza.co.za/images/Desktop%20PCs/dellprecision3420i56thgenautocadworkstationcomputerrefurbished.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/dellprecision3420.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/30371876-2299.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/dellprecision3420rear.webp"
        ],
        options: [],
        category: "Desktop PCs",
        status: "draft"
    },

    {
        id: 15,
        handle: "refurbished-lenovo-thinkcentre-m720s-sff-i3-8th-gen-8gb-ddr4-500gb-hdd-computer",
        title: "REFURBISHED - LENOVO THINKCENTRE M720S - SFF - I3 8TH GEN - 8GB DDR4 - 500GB HDD - COMPUTER",
        description: "The reliable Lenovo ThinkCentre M720s Small Form Factor desktop, perfect for everyday computing tasks and office productivity. This refurbished system offers a compact design with solid performance, making it an ideal choice for home offices or small business setups. With a focus on dependability and efficiency, it delivers the essential features users search for in a compact PC.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre M720s\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i3-8100\n\nGPU:\nIntel® HD Graphics\n\nRAM:\n8GB DDR4\n\nSSD:\n500GB Hard Drive\n\nCONNECTIVITY:\nEthernet LAN\n\nPORTS:\n4 x USB 2.0\n4 x USB 3.0\n1 x DisplayPorts\n1 x LAN Port\n1 x Headphone/Microphone combo port\n1 x VGA\n\nOPERATING SYSTEM:\nWindows 10 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre M720s\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 2250.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M720S - SFF - I3 8TH GEN - 8GB DDR4 - 500GB HDD - COMPUTER": "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovothinkcentrem910s-sff-2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/46150620-5801834264.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/46150620-5721091954.webp"
        ],
        options: [],
        category: "Desktop PCs",
        status: "draft"
    },

    {
        id: 14,
        handle: "refurbished-dell-optiplex-3080-sff-i5-10th-gen-16gb-ddr4-512gb-nvme-dell-p2319h-23inch-computer-set",
        title: "REFURBISHED - DELL OPTIPLEX 3080 SFF - I5 10TH GEN - 16GB DDR4 - 512GB NVME - DELL P2319H - 23INCH - COMPUTER SET",
        description: "The Dell OptiPlex 3080 Small Form Factor desktop delivers reliable performance for everyday office tasks, remote work, and home computing. Powered by a 10th generation Intel Core i5 processor with 16GB of fast DDR4 memory and a 512GB NVMe SSD, this system offers smooth multitasking and quick boot times. Perfect for students, professionals, or anyone needing a compact, capable desktop setup.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 3080\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-10500\n\nRAM:\n16GB DDR4\n\nSSD:\n512GB NVMe Solid State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 3.0\n2 x USB 2.0\nHeadphone/Microphone combo port\n1 x LAN Port\n1 x DisplayPort\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY:\n58.4 cm (23\")\n1920 x 1080 pixels\nFull HD LCD\n\nWhat's in the box?\nDell OptiPlex 3080\nDual Power Cable OR 2 X Single Power Cables\n23 Inch Screen\n1 x Display cable\n1 x FREE Wired Keyboard \n1 x FREE Wired Mouse \n\nWARRANTY:\n12 Months",
        price: 9960.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 3080 SFF - I5 10TH GEN - 16GB DDR4 - 512GB NVME - DELL P2319H - 23INCH - COMPUTER SET": "https://localtechza.co.za/images/Desktop%20PCs/delloptiplex3080computersetrefurbished-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/frontview3resize.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/dellp2319h-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/rearview.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/dell-p2419h.webp"
        ],
        options: [],
        category: "Desktop PCs",
        status: "out"
    },

    {
        id: 13,
        handle: "refurbished-lenovo-thinkcentre-m80s-sff-i5-10th-gen-16gb-ddr4-256gb-ssd-lenovo-thinkvision-s24-4e-23-8inch-computer-se",
        title: "REFURBISHED - LENOVO THINKCENTRE M80S SFF - I5 10TH GEN - 16GB DDR4 - 256GB SSD - LENOVO THINKVISION S24-4E - 23.8INCH - COMPUTER SE",
        description: "This refurbished Lenovo ThinkCentre M80s SFF desktop computer packs a 10th generation Intel Core i5 processor and 16GB of DDR4 memory, perfect for everyday productivity and multitasking. Paired with a 256GB solid state drive for fast boot times and application loading, it also includes a brand-new 23.8-inch ThinkVision S24-4e monitor, making it an ideal compact workstation for home or office use. Enjoy reliable performance and modern connectivity in a space-saving design.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre M80s\n\nFORM FACTOR:\nSmall Form Factor\n\nPROCESSOR:\nIntel® Core™ i5-10400\n\nPROCESSOR SPEED:\nBase Frequency: 2.50GHz\nMax Turbo Frequency: 4.40GHz\n\nPROCESSOR CORES – THREADS:\n6 Cores\n12 Threads\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n256GB Solid State Drive\n\nGRAPHICS:\nIntel® UHD Graphics 630\n\nNETWORKING:\nEthernet LAN\n\nCabling technology - 10/100/1000Base-T(X)\n\nPORTS:\n2 x USB 2.0\n6 x USB 3.0\n1 x LAN Port\n1 x Headphone/Microphone combo port\n2 x Display Port\n1 x HDMI\n1 x Type-C\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY SPECIFICATIONS:\nLenovo ThinkVision S24-4e 23.8\" FHD IPS Monitor (NEW)\n\nThe Lenovo ThinkVision S24-4e is a sleek and reliable 23.8-inch Full HD monitor designed for comfortable everyday productivity, business use and entertainment. Featuring an IPS panel, 100Hz refresh rate and 4ms response time, it delivers smooth visuals, vibrant colours and responsive performance.\n\nKey Features\n\nScreen Size: 23.8 inches\nResolution: 1920 × 1080 Full HD\nPanel Type: IPS\nAspect Ratio: 16:9\nRefresh Rate: 100Hz\nResponse Time: 4ms\nBacklight: WLED\nDisplay: Clear, vibrant images with wide viewing angles\nDesign: Slim, modern and professional\n\nPorts\n\n1x HDMI 1.4\n1x VGA\n\nWhat's in the box?\nLenovo ThinkCentre M80s\nLenovo ThinkVision S24-4e 23.8\"\nPower Cable\n1 x Display cable\n1 x FREE Wired Keyboard \n1 x FREE Wired Mouse \n\nWARRANTY:\n12 Month",
        price: 9950.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M80S SFF - I5 10TH GEN - 16GB DDR4 - 256GB SSD - LENOVO THINKVISION S24-4E - 23.8INCH - COMPUTER SE": "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkcentrem80i510th-setupdate.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkcentrem801.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkcentrem80i510th.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkcentrem80sgen3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkvisions24-4ecomputermonitor1.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkvisions24-4ecomputermonitor2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkvisions24-4ecomputermonitor3.webp"
        ],
        options: [],
        category: "Desktop PCs",
        status: "draft"
    },

    {
        id: 12,
        handle: "refurbished-hp-elitedesk-800-g6-sff-i5-10th-gen-16gb-ddr4-256gb-nvme-hp-p24-g5-24inch-computer-set",
        title: "REFURBISHED - HP ELITEDESK 800 G6 SFF - I5 10TH GEN - 16GB DDR4 - 256GB NVME - HP P24 G5 - 24INCH - COMPUTER SET",
        description: "The refurbished HP EliteDesk 800 G6 SFF delivers reliable business performance in a compact Small Form Factor design. Perfect for home offices or professional workspaces, this system offers excellent multitasking capability with its Intel processor and generous memory configuration. It includes a matching 24-inch display, making it a complete computer set ready to use.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nMAKE:\nHP\nMODEL:\nEliteDesk 800 G6\nFORM FACTOR:\nSmall Form Factor\nCPU:\nIntel® Core™ i5-10500T\n12 MB Intel® Smart Cache\nCPU SPEED:\n2.30GHz\nCORES – THREADS:\n6 Cores\n12 Threads\nRAM:\n16GB DDR4\nSSD:\n256GB NVMe Solid-State Drive\nGPU:\nIntel® UHD Graphics 630\nOPTICAL DRIVE:\nNone\nDRIVE BAYS:\n1 x 3.5\"\nNETWORKING:\nEthernet LAN\nPORTS:\n4 x USB 2.0\n4 x USB 3.0\n1 x Headphone/Microphone combo port\n1 x LAN Port\n2 x DisplayPorts\nDISPLAY SPECIFICATIONS:\nDisplay: NEW HP P24 G5 - 24INCH\nScreen Size: 23.8-inch\nPanel Type: IPS LCD\nResolution: Full HD (1920 x 1080)\nAspect Ratio: 16:9\nRefresh Rate: Up to 75Hz\nBrightness: 250 nits\nContrast Ratio: 1000:1\nResponse Time: 5ms GtG (with overdrive)\nViewing Angles: 178° horizontal / 178° vertical\nAnti-Glare Screen\n3-Sided Micro-Edge Bezel\nConnectivity\n1 x HDMI 1.4\n1 x DisplayPort 1.2\n1 x VGA\nHDCP Support\nVESA Mount Compatible (100 x 100mm)\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP EliteDesk 800 G6\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 8950.00,
        images: {
            "REFURBISHED - HP ELITEDESK 800 G6 SFF - I5 10TH GEN - 16GB DDR4 - 256GB NVME - HP P24 G5 - 24INCH - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk805g6sffrefurbished3set.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk805g6sffrefurbished3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk805g6sffrefurbished.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk805g6sffrefurbished33.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpp24g5fhdmonitor1.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpp24g5fhdmonitor5.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "out"
    },

    {
        id: 11,
        handle: "refurbished-lenovo-v530s-sff-i7-8th-gen-16gb-ddr4-256gb-ssd-aoc-g2460vq6-24inch-computer-set",
        title: "REFURBISHED - LENOVO V530S SFF - I7 8TH GEN - 16GB DDR4 - 256GB SSD - AOC G2460VQ6 - 24INCH - COMPUTER SET",
        description: "This refurbished Lenovo V530S Small Form Factor desktop PC delivers solid performance for office and home use. Powered by an Intel Core i7 8th generation processor with 16GB of DDR4 memory and a 256GB solid-state drive, it offers responsive multitasking and fast boot times. Paired with the AOC G2460VQ6 24-inch Full HD monitor, this computer set is ready for work or play.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nV530S\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i7-8700\n\nGPU:\nIntel® UHD Graphics 630\n\nRAM:\n16GB DDR4\n\nSSD:\n256GB Solid-State Drive\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 3.0\n4 x USB 2.0\n1 x HDMI\n1 x VGA\nHeadphone & mic combo\n1 x LAN Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY:\nAOC G2460VQ6\n\n24 Inch\n1920 × 1080 resolution\n75Hz refresh rate\nAMD FreeSync technology\n16:9 widescreen aspect ratio\nDisplayPort connectivity\nHDMI connectivity\nVGA connectivity\n\nBOX CONTENTS:\nLenovo V530s SSF\nDual Power Cable OR 2 X Single Power Cables\n24 Inch Screen\n1 x Display cable\n1 x FREE Wired Keyboard \n1 x FREE Wired Mouse \n\nWARRANTY:\n12 Months",
        price: 7950.00,
        images: {
            "REFURBISHED - LENOVO V530S SFF - I7 8TH GEN - 16GB DDR4 - 256GB SSD - AOC G2460VQ6 - 24INCH - COMPUTER SET": "https://localtechza.co.za/images/Desktop%20PCs/lenovov530sdesktoprefurbished1set-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/lenovov530sdesktoprefurbished3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/aocg2460vq6-monitor.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/lenovov530sdesktoprefurbished2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/lenovov530sdesktoprefurbished.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/aocg2460vq6-1l.webp"
        ],
        options: [],
        category: "Desktop PCs",
        status: "draft"
    },

    {
        id: 9,
        handle: "refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set",
        title: "REFURBISHED - HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 5 PRO - 8GB DDR4 - 256GB SSD - HP PRODISPLAY P202 - 20INCH - COMPUTER SET",
        description: "The HP EliteDesk 705 G4 Mini PC is a compact business-class desktop perfect for office productivity, home administration, and everyday computing. With its AMD PRO processor and space-saving Mini form factor, it delivers reliable performance without taking up much desk space.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nMAKE:\nHP\n\nMODEL:\nEliteDesk 705 G4\n\nFORM FACTOR:\nMini PC\n\nCPU:\nAMD Ryzen 5 Pro 2400G\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nRadeon Vega 11 Graphics\n\nCONNECTIVITY:\nEthernet LAN\n\nPORTS:\n6 x USB 3.0\n1 x Type-C\n1 x Headphone/Microphone combo port\n1 x LAN Port\n2 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nSCREEN SIZE:\n20\"\n\nRESOLUTION:\n1600 x 900\n\nBRIGHTNESS:\n250 cd/m²\n\nCOLOR SUPPORT:\n16.7 Million Colors\n\nINPUTS:\n1 x VGA\n\nWhat's in the box?\n\nHP EliteDesk 705 G4 Mini PC\nDual Power Cable OR 2 X Single Power Cables\n20 Inch Screen\n1 x Display Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 4950.00,
        images: {
            "REFURBISHED - HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 5 PRO - 8GB DDR4 - 256GB SSD - HP PRODISPLAY P202 - 20INCH - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-4.webp",
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 8,
        handle: "refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set",
        title: "REFURBISHED - MECER JUPITER H610 MINI PC - I3 12TH GEN - 8GB DDR4 - 128GB SSD - PHILIPS - 20INCH - COMPUTER SET",
        description: "The Mecer Jupiter H610 Mini PC delivers reliable performance and space-saving design for home and office use. This compact desktop features an Intel Core i3 12th generation processor, 8GB of DDR4 memory, and a 128GB SSD for responsive multitasking. With multiple connectivity options and a compact footprint, it is an excellent choice for users seeking a dependable computer setup.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nMecer\n\nMODEL:\nJupiter H610\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nIntel® Core™ i3-12100\n\nPROCESSOR SPEED:\n3.30GHz\n\nPROCESSOR CORES – THREADS:\n4 Cores – 8 Threads\n\nMEMORY:\n8GB DDR4\n\nSTORAGE:\n128GB Solid State Drive\n\nGRAPHICS:\nIntel® UHD Graphics 730\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\nWi-Fi\n\nPORTS:\n4 x USB 3.0\n2 x USB 2.0\n2 x Type-C\n1 x Headphone/Microphone\n1 x LAN Port\n2 x Display Port\n1 x HDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY SPECIFICATIONS:\nPhilips Monitor\n\nSpecifications:\nScreen Size: 20\"\nResolution: 1600 x 900\nImage Brightness: 250 cd/m²\nColor Support: 16.7 Million Colors\n1 x VGA\n\nWhat's in the box?\nMecer Jupiter H610\nDual Power Cable OR 2 X Single Power Cables\n20 Inch Screen\n1 x Display Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 4950.00,
        images: {
            "REFURBISHED - MECER JUPITER H610 MINI PC - I3 12TH GEN - 8GB DDR4 - 128GB SSD - PHILIPS - 20INCH - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h410-mini-pc-i3-10th-gen-8gb3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb4.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb2.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    
    
    
    
    
    
    
    // =====================
    // Laptops
    // =====================
    {
        id: 83,
        handle: "refurbished-dell-precision-5570-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a1000-15-6inch-laptop-autocad-workstation-c-grade",
        title: "REFURBISHED - DELL PRECISION 5570 - I7 12TH GEN - 64GB DDR5 - 1TB NVME - NVIDIA RTX A1000 - 15.6INCH - LAPTOP - AUTOCAD WORKSTATION - C-GRADE",
        description: "The Dell Precision 5570 mobile workstation delivers powerful performance for professionals. This refurbished laptop features a 12th generation Intel Core i7 processor, 64GB of DDR5 memory, and a spacious 1TB NVMe SSD. With dedicated NVIDIA RTX A1000 graphics and a 15.6-inch display, it is perfectly suited for demanding tasks like AutoCAD and other professional workloads. \n\nCONDITION/GRADE: REFURBISHED GRADE: C-Grade\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nPrecision 5570\n\nCPU:\nIntel® Core™ I7-12800H\n\nRAM:\n64GB DDR5\n\nSSD:\n1TB NVMe Solid-State Drive\n\nGPU:\nNVIDIA RTX A1000\n\nGPU Memory:\n4GB\n\nGPU Type:\nGDDR6\n\nCUDA Cores:\n2048\n\nMemory interface:\n128-bit\n\nIntel® Iris® Xe Graphics:\nIntegrated\n\nDISPLAY:\n15.6\" Full HD\n\nLED-backlit:\nYes\n\n16:10 Aspect Ratio:\nYes\n\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nHD Audio\n\nWaves:\nYes\n\nWEBCAM:\nHD\n\nNETWORKING:\nBluetooth\n\nWi-Fi 5 (802.11ac)\n\nPORTS:\n2 x Type-C\n\n1 x Type-C Charging port\n\n1 x Headphone/Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Precision 5570\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 15950.00,
        images: {
            "REFURBISHED - DELL PRECISION 5570 - I7 12TH GEN - 64GB DDR5 - 1TB NVME - NVIDIA RTX A1000 - 15.6INCH - LAPTOP - AUTOCAD WORKSTATION - C-GRADE": "https://localtechza.co.za/images/Laptops/dellprecision5560laptoprefurbished-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/dellprecision5560workstationlaptoprefurbished2.webp",
            "https://localtechza.co.za/images/Laptops/dell5570c2.webp",
            "https://localtechza.co.za/images/Laptops/dellprecision5560workstationlaptoprefurbished5.webp",
            "https://localtechza.co.za/images/Laptops/dellprecision5560workstationlaptoprefurbished1.webp",
            "https://localtechza.co.za/images/Laptops/dellprecision5560workstationlaptoprefurbished4.webp",
            "https://localtechza.co.za/images/Laptops/dellprecision5560workstationlaptoprefurbished3.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 82,
        handle: "refurbished-hp-dragonfly-g4-i7-13th-gen-16gb-ddr5-256gb-nvme-13-5-inch-laptop",
        title: "REFURBISHED - HP DRAGONFLY G4 - I7 13TH GEN - 16GB DDR5 - 256GB NVME - 13.5 INCH - LAPTOP",
        description: "The HP Dragonfly G4 is a premium, ultra-light business laptop designed for professionals who require portability, performance and advanced security. With its sleek design, powerful 13th Generation Intel processor and high-quality 13.5-inch display, it is ideal for business travel and everyday productivity.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nDragonfly G4\n\nPROCESSOR:\nIntel® Core™ i7-1365U\n12 MB Intel® Smart Cache\n\nPROCESSOR SPEED:\nPerformance-core Base Frequency: 1.80GHz\nEfficient-core Max Turbo Frequency: 3.90GHz\nPerformance-core Max Turbo Frequency: 5.20GHz\n\nPROCESSOR CORES - THREADS:\n10 Cores\n12 Threads\n\nMEMORY:\n16GB DDR5\n\nSTORAGE:\n256GB NVMe Solid-State Drive\n\nGRAPHICS:\nIntel® Iris® Xe Graphics eligible\n\nDISPLAY:\n13.5\" FHD\nLED-backlit\nAnti-glare screen\n\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nYes\n\nWEBCAM:\nYes\n\nNETWORKING:\nWi-Fi\nBluetooth\n\nPORTS:\n1 x USB 3.2\n2 x Type-C\n1 x HDMI\n1 x Headphone / Microphone Combo Jack\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP DRAGONFLY G4\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 15950.00,
        images: {
            "REFURBISHED - HP DRAGONFLY G4 - I7 13TH GEN - 16GB DDR5 - 256GB NVME - 13.5 INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/hpdragonflyg4.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/hpdragonflyg42.webp",
            "https://localtechza.co.za/images/Laptops/hpdragonflyg41.webp",
            "https://localtechza.co.za/images/Laptops/hpdragonflyg43.webp"
        ],
        options: [],
        category: "Laptops"
    },

    
    
    {
        id: 55,
        handle: "dell-pro-14-plus-pb14250-ultra-7-265u-16gb-ddr5-512gb-nvme-14inch-laptop-new",
        title: "DELL PRO 14 PLUS PB14250 - ULTRA 7 265U - 16GB DDR5 - 512GB NVME - 14INCH - LAPTOP - NEW",
        description: "The Dell Pro 14 Plus PB14250 is a smart choice for professionals who need reliable performance on the go. This 14-inch laptop packs a modern Intel Core Ultra 7 processor and fast DDR5 memory, making it ideal for everyday tasks, video calls, and light creative work. With a compact design and solid-state storage, it’s built to keep you productive whether you're at your desk or working from a coffee shop.\n\nCONDITION/GRADE:\nREFURBISHED GRADE: New No Box\n\nSPECIFICATIONS:\n\nBRAND:\nDell\n\nMODEL:\nPro 14 Plus PB14250\n\nPROCESSOR:\nIntel Core Ultra 7 265U\nBase clock: ~2.10 GHz\nMax boost frequency: up to 5.3 GHz\nSmart Cache: 12 MB\nCores & Threads: 12 cores, 14 threads\n\nMEMORY:\n16GB DDR5\nSpeed: 5600MHz\n\nSTORAGE:\n512GB NVMe Solid State Drive\n\nDISPLAY:\n14inch Full HD+ (1920 x 1200)\nIPS LCD\nAnti-Glare\n300nits Brightness\n45% NTSC\nGRAPHICS CARD:\nIntel Graphics\n\nCAMERA:\nYes\n\nCONNECTIVITY:\nWireless & Bluetooth\nWi-Fi 7\nBluetooth\nPorts / Expansion\n2 x Thunderbolt 4 (USB-C, DisplayPort Alt Mode + Power Delivery)\n2 x USB-A 3.2 Gen 1\n1 x HDMI 2.1\n1 x combo audio jack\n\nSECURITY & MANAGEMENT:\nTPM 2.0 security chip\n\nBATTERY & POWER:\n3-cell, ~45 Wh battery\n65 W USB-C power adapter (ExpressCharge capable)\nA 3-cell, 45 Wh battery paired with Dell’s USB-C ExpressCharge technology balances all-day productivity with rapid top-ups\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nBOX CONTENTS:\nWhat's in the box?\nDELL PRO 14 Plus PB14250\nCharger & Power Cable\nFREE Laptop Bag\n\nWARRANTY:\nDell ProSupport (Until February 28, 2030)",
        price: 19950.00,
        images: {
            "DELL PRO 14 PLUS PB14250 - ULTRA 7 265U - 16GB DDR5 - 512GB NVME - 14INCH - LAPTOP - NEW": "https://localtechza.co.za/images/Laptops/123.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/345.webp",
            "https://localtechza.co.za/images/Laptops/567.webp",
            "https://localtechza.co.za/images/Laptops/789.webp",
            "https://localtechza.co.za/images/Laptops/765.webp",
            "https://localtechza.co.za/images/Laptops/432.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 54,
        handle: "refurbished-dell-precision-7750-i7-10th-gen-32gb-ddr4-1tb-nvme-nvidia-rtx-3000-17-3-inch-laptop-autocad-workstation",
        title: "REFURBISHED - DELL PRECISION 7750 - I7 10TH GEN - 32GB DDR4 - 1TB NVME - NVIDIA RTX 3000 - 17.3 INCH - LAPTOP - AUTOCAD WORKSTATION",
        description: "The Dell Precision 7750 is a powerful refurbished workstation laptop designed for professionals who need reliable performance for demanding tasks like AutoCAD, engineering, and content creation. With a 10th generation Intel Core i7 processor and 32GB of DDR4 memory, this machine handles multitasking and large workloads with ease. The dedicated NVIDIA RTX 3000 graphics and spacious 1TB NVMe SSD provide the speed and graphical power required for professional applications, all within a portable 17.3-inch form factor.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nPrecision 7750\n\nPROCESSOR:\nIntel® Core™ i7-10850H\n\n12 MB Intel® Smart Cache\n\nPROCESSOR SPEED:\n2.70GHz Processor Base Frequency\n5.10GHz Max Turbo Frequency\n\nPROCESSOR CORES - THREADS:\n6 Cores\n12 Threads\n\nMEMORY:\n32GB DDR4\n\nSTORAGE:\n1TB Solid-State Drive (NVMe)\n\nGRAPHICS:\nNvidia Quadro RTX 3000\n\n6GB GDDR6\n192-bit\nCUDA Cores: 1920\nIntel® UHD Graphics for 10th Gen Intel® Processors\n\nDISPLAY:\n17.3\" HD\nLED-backlit\n16:9 Aspect Ratio\n\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nRealtek ALC3281-CG\nWaves\n\nWEBCAM:\nYes\n\nNETWORKING:\nBluetooth\nWi-Fi\n\nPORTS:\n3 x USB 3.2\n2 x Type-C\n1 x HDMI 2.0\n1 x LAN Port\n1 x Headphone/Microphone combo port\nDC-in jack\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Precision 7750\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 18950.00,
        images: {
            "REFURBISHED - DELL PRECISION 7750 - I7 10TH GEN - 32GB DDR4 - 1TB NVME - NVIDIA RTX 3000 - 17.3 INCH - LAPTOP - AUTOCAD WORKSTATION": "https://localtechza.co.za/images/Laptops/dellprecision7760cg22-3000.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/dell-precision7760autocad-laptop-refurbished.webp",
            "https://localtechza.co.za/images/Laptops/dellprecision7750side.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 53,
        handle: "refurbished-dell-precision-7560-i7-11th-gen-32gb-ddr4-512gb-nvme-nvidia-rtx-a4000-15-6inch-touch-screen-autocad-workstation-laptop",
        title: "REFURBISHED - DELL PRECISION 7560 - I7 11TH GEN - 32GB DDR4 - 512GB NVME - NVIDIA RTX A4000 - 15.6INCH - TOUCH SCREEN - AUTOCAD WORKSTATION - LAPTOP",
        description: "The Dell Precision 7560 is a refurbished laptop designed for professionals who need high-performance computing and reliable graphics. This powerful mobile workstation is perfect for CAD applications, 3D modelling, and video editing, featuring an Intel Core i7 processor and NVIDIA RTX graphics.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS: \nBRAND: Dell\nMODEL: Precision 7560\nCPU: Intel® Core™ i7 -11850H\nRAM: 32GB DDR4\nSSD: 512GB NVMe Solid-State Drive\nGPU: NVIDIA RTX A4000\nVideo Memory: 8 GB GDDR6\nMemory Bus Width: 256-bit\nMemory Bandwidth: Up to 384 GB/s\nCUDA Cores: 5120\nIntel® Iris® Xe Graphics\nDisplay: 15.6\" FHD\nTouch Screen\nLED-backlit\n16:9 Aspect Ratio\nKeyboard Layout: Numeric keypad\nOptical Drive: None\nAudio: Yes\nWebcam: Yes\nNetworking: Bluetooth\nEthernet\nWiFi\nPorts: 2 x USB 3.0\n2 x Type-C\n1 x HDMI\n1 x Headphone/Microphone combo port\n1 x DC-in jack\n1 x LAN Port\nOperating System: Windows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Precision 7560\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 18950.00,
        images: {
            "REFURBISHED - DELL PRECISION 7560 - I7 11TH GEN - 32GB DDR4 - 512GB NVME - NVIDIA RTX A4000 - 15.6INCH - TOUCH SCREEN - AUTOCAD WORKSTATION - LAPTOP": "https://localtechza.co.za/images/Laptops/dell-precision-7560-32gb.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/dellprecision7550refurbishedlaptop1.webp",
            "https://localtechza.co.za/images/Laptops/dellprecision7550refurbishedlaptop3.webp",
            "https://localtechza.co.za/images/Laptops/dellprecision7550refurbishedlaptop2.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 52,
        handle: "dell-latitude-5550-ultra-7-165h-16gb-ddr5-256gb-nvme-15-6-inch-touch-screen-laptop-demo",
        title: "DELL LATITUDE 5550 - ULTRA 7 165H - 16GB DDR5 - 256GB NVME - 15.6 INCH - TOUCH SCREEN - LAPTOP - DEMO",
        description: "The Dell Latitude 5550, a reliable refurbished laptop designed for productivity and everyday business use. This model features an Intel Core Ultra processor and ample memory, making it ideal for office tasks, multitasking and running business applications smoothly.\n\n\nREFURBISHED GRADE: DEMO Boxed\n\nSPECIFICATIONS:\n\nBRAND:\nDell\n\nMODEL:\nLatitude 5550\n\nPROCESSOR:\nIntel® Core™ Ultra 7 165H\n\nPROCESSOR SPEED:\n1.40GHz\n\nPROCESSOR CORES - THREADS:\n16 X Cores\n22 X Threads\n\nMEMORY:\n16GB DDR5\n\nSTORAGE:\n256GB NVMe Solid State Drive\n\nGRAPHICS:\nIntel® Arc™ graphics\n\nDISPLAY:\n15.6\" FHD\nTouch Screen\nLED-backlit\n16:9 Aspect Ratio\n\nKEYBOARD LAYOUT:\nUK Keyboard layout\n\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nMaxxAudio\n\nWEBCAM:\nYes\n\nNETWORKING:\nBluetooth\nWi-Fi\n\nPORTS:\n2 x USB 3.2\n2 x Type-C\n1 x HDMI\n1 x LAN Port\n1 x Headphone/Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Latitude 5550\nCharger & Power Cable\n\nWARRANTY:\nDell ProSupport: Ending on April 26, 2028",
        price: 18500.00,
        images: {
            "DELL LATITUDE 5550 - ULTRA 7 165H - 16GB DDR5 - 256GB NVME - 15.6 INCH - TOUCH SCREEN - LAPTOP - DEMO": "https://localtechza.co.za/images/Laptops/delllatitude55504.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/delllatitude55502.webp",
            "https://localtechza.co.za/images/Laptops/delllatitude55501.webp",
            "https://localtechza.co.za/images/Laptops/delllatitude55503.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 51,
        handle: "demo-dell-pro-14-plus-pb14250-ultra-5-235u-16gb-ddr5-512gb-nvme-14inch-laptop-demo",
        title: "DEMO DELL PRO 14 PLUS PB14250 - ULTRA 5 235U - 16GB DDR5 - 512GB NVME - 14INCH - LAPTOP - DEMO",
        description: "The Dell Pro 14 Plus PB14250 with Intel Core Ultra 5 235U is a mainstream commercial 14-inch business laptop designed for modern professionals and hybrid workers. It delivers AI-ready compute, robust security features, and a sleek design to support productivity and collaboration in busy work environments.\n\n\nREFURBISHED GRADE: DEMO no box\n\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nPro 14 Plus PB14250\n\nPROCESSOR:\nIntel® Core™ Ultra 5 235U\n\nCPU CORES:\n12 Total Cores\n14 Total Threads\n\nMEMORY:\n16GB DDR5\n\nSTORAGE:\n512GB NVMe Solid State Drive\n\nDISPLAY:\n14inch Full HD+ (1920 × 1200)\nIPS LCD\nAnti-Glare\n300nits Brightness\n45% NTSC\n\nGRAPHICS:\nIntel® Graphics\n\nCAMERA:\nYes\n\nCONNECTIVITY:\nWireless & Bluetooth\nWi-Fi 7\nBluetooth\n\nPORTS / EXPANSION:\n2 × Thunderbolt™ 4 (USB-C, DisplayPort Alt Mode + Power Delivery)\n2 × USB-A 3.2 Gen 1\n1 × HDMI 2.1\n1 × combo audio jack\n\nSECURITY & MANAGEMENT:\nTPM 2.0 security chip\n\nBATTERY & POWER:\n3-cell, ~45 Wh battery\n65 W USB-C power adapter (ExpressCharge™ capable)\nA 3-cell, 45 Wh battery paired with Dell’s USB-C ExpressCharge™ technology balances all-day productivity with rapid top-ups\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\n\nWhat's in the box?\nDELL PRO 14 Plus PB14250\nCharger & Power Cable\n\n\nWARRANTY:\nDell ProSupport (Until August 03, 2031)",
        price: 17950.00,
        images: {
            "DEMO DELL PRO 14 PLUS PB14250 - ULTRA 5 235U - 16GB DDR5 - 512GB NVME - 14INCH - LAPTOP - DEMO": "https://localtechza.co.za/images/Laptops/555.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/765.webp",
            "https://localtechza.co.za/images/Laptops/789.webp",
            "https://localtechza.co.za/images/Laptops/567.webp",
            "https://localtechza.co.za/images/Laptops/345.webp"
        ],
        options: [],
        category: "Laptops"
    },

    {
        id: 50,
        handle: "refurbsihed-dell-latitude-7440-i7-13th-gen-16gb-lpddr5-512gb-nvme-14-inch-laptop",
        title: "REFURBSIHED - DELL LATITUDE 7440 - I7 13TH GEN - 16GB LPDDR5 - 512GB NVME - 14 INCH - LAPTOP",
        description: "The Dell Latitude 7440, a premium business-class laptop built for professionals who demand reliability and portability. This model features a 14-inch display and modern connectivity, making it ideal for office productivity, remote work, and everyday multitasking.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nBRAND:\nDell\n\nMODEL:\nLatitude 7440\n\nPROCESSOR:\nIntel® Core™ i7-1365U\n\nPROCESSOR SPEED:\n1.80GHz\n\nPROCESSOR CORES - THREADS:\n10 Cores - 12 Threads\n\nMEMORY:\n16GB LPDDR5\n\nSTORAGE:\n512GB NVME Solid-State Drive\n\nGRAPHICS:\nIntel Iris Xe Graphics\n\nDISPLAY:\n14\" Full HD\nLED-backlit\n16:9 Aspect Ratio\n\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nMaxxAudio Pro\n\nWEBCAM:\nYes\n\nNETWORKING:\nBluetooth\nWi-Fi 6\n\nPORTS:\n2 x USB 3.2\n2 x Type-C\n1 x HDMI\n1 x Headphone/Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Latitude 7440\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 16950.00,
        images: {
            "REFURBSIHED - DELL LATITUDE 7440 - I7 13TH GEN - 16GB LPDDR5 - 512GB NVME - 14 INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/delllatitude7440refurbishedlaptop3.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/delllatitude7440refurbishedlaptop.webp",
            "https://localtechza.co.za/images/Laptops/delllatitude7440laptoprefurbished2.webp",
            "https://localtechza.co.za/images/Laptops/delllatitude7440laptoprefurbished1.webp",
            "https://localtechza.co.za/images/Laptops/delllatitude7440refurbishedlaptop1.webp",
            "https://localtechza.co.za/images/Laptops/delllatitude7440refurbishedlaptop2.webp"
        ],
        options: [],
        category: "Laptops",
        status: "out"
    },

    {
        id: 49,
        handle: "demo-dell-pro-14-plus-pb14250-ultra-5-236v-16gb-ddr5-512gb-nvme-14inch-laptop-demo",
        title: "DEMO DELL PRO 14 PLUS PB14250 - ULTRA 5 236V - 16GB DDR5 - 512GB NVME - 14INCH - LAPTOP - DEMO",
        description: "The Dell Pro 14 Plus PB14250 with Intel Core Ultra 5 236V is a modern commercial 14-inch laptop designed for today's professionals. It blends AI-ready performance, reliable security, and a sleek business look, making it perfect for hybrid work and everyday productivity tasks.\n\nCONDITION/GRADE: REFURBISHED GRADE: DEMO no box\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nPROCESSOR:\nIntel Core Ultra 5 236V\n\nBASE CLOCK:\n~2.1 GHz\n\nMAX BOOST FREQUENCY:\nup to 4.7 GHz\n\nSMART CACHE:\n8 MB\n\nCORES & THREADS:\nTotal Cores: 8\nTotal Threads: 8\n\nMEMORY:\n16GB DDR5\n\nSTORAGE:\n512GB NVMe Solid State Drive\n\nDISPLAY:\n14inch Full HD+ (1920 × 1200)\nIPS LCD\nAnti-Glare\n300nits Brightness\n45% NTSC\n\nGRAPHICS CARD:\nIntel Arc 130V GPU\n\nCAMERA:\nYes\n\nCONNECTIVITY:\nWireless & Bluetooth\nWi-Fi 7\nBluetooth\n\nPorts / Expansion:\n2 × Thunderbolt 4 (USB-C, DisplayPort Alt Mode + Power Delivery)\n2 × USB-A 3.2 Gen 1\n1 × HDMI 2.1\n1 × combo audio jack\n\nSECURITY & MANAGEMENT:\nTPM 2.0 security chip\n\nBATTERY & POWER:\n3-cell, ~55 Wh battery\n65 W USB-C power adapter (ExpressCharge capable)\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDELL PRO 14 Plus PB14250\nCharger & Power Cable\n\nWARRANTY:\nDell ProSupport (Until October 7, 2029)",
        price: 16950.00,
        images: {
            "DEMO DELL PRO 14 PLUS PB14250 - ULTRA 5 236V - 16GB DDR5 - 512GB NVME - 14INCH - LAPTOP - DEMO": "https://localtechza.co.za/images/Laptops/555.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/345.webp",
            "https://localtechza.co.za/images/Laptops/567.webp",
            "https://localtechza.co.za/images/Laptops/789.webp",
            "https://localtechza.co.za/images/Laptops/765.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 48,
        handle: "refurbished-hp-zbook-firefly-14-g9-i7-12th-gen-16gb-ddr5-512gb-nvme-nvidia-t550-14-inch-touch-screen-autocad-workstation-laptop",
        title: "REFURBISHED - HP ZBOOK FIREFLY 14 G9 - I7 12TH GEN - 16GB DDR5 - 512GB NVME - NVIDIA T550 - 14 INCH - TOUCH SCREEN - AUTOCAD WORKSTATION - LAPTOP",
        description: "The HP ZBook Firefly 14 G9 as a powerful and portable solution for professionals who need reliable performance on the go. This refurbished workstation combines the sleek portability of an EliteBook with the power required for demanding design, engineering and everyday business tasks. Perfect for users searching for a refurbished desktop PC alternative that delivers desktop-class performance in a compact laptop chassis.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nBRAND:\nHP\n\nMODEL:\nZbook Firefly 14 G9\n\nPROCESSOR:\nIntel Core i7 1255U\n\nPROCESSOR SPEED:\n1.70GHz\n\nPROCESSOR CORES - THREADS:\nCores: 10\nThreads: 12\n\nMEMORY:\n16GB DDR5\n\nSTORAGE:\n512GB NVME Solid-State Drive\n\nGRAPHICS:\nNVIDIA T550\n4GB GDDR6 on a 64-bit memory bus\nCUDA / Shading Cores: 1,024\nIntel Iris Xe Graphics eligible\n\nDISPLAY:\n14\" FHD\nTouch Screen\nLED-backlit\n16:9 Aspect Ratio\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nBang & Olufsen\n\nWEBCAM:\nYes\n\nNETWORKING:\nBluetooth\nWi-Fi\n\nPORTS:\n2 x USB 3.2\n1 x HDMI\n2 x Type-C\n1 x Headphone/Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP ZBOOK FIREFLY 14 G9\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 15950.00,
        images: {
            "REFURBISHED - HP ZBOOK FIREFLY 14 G9 - I7 12TH GEN - 16GB DDR5 - 512GB NVME - NVIDIA T550 - 14 INCH - TOUCH SCREEN - AUTOCAD WORKSTATION - LAPTOP": "https://localtechza.co.za/images/Laptops/hpzbook14g9.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/hpzbook14g92.webp",
            "https://localtechza.co.za/images/Laptops/hpzbook14g91.webp",
            "https://localtechza.co.za/images/Laptops/hpzbook14g94.webp",
            "https://localtechza.co.za/images/Laptops/hpzbook14g93.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    
    {
        id: 46,
        handle: "refurbished-hp-elitebook-840-g10-i5-13th-gen-16gb-ddr5-265gb-nvme-14inch-laptop",
        title: "REFURBISHED - HP ELITEBOOK 840 G10 - I5 13TH GEN - 16GB DDR5 - 265GB NVMe - 14INCH - LAPTOP",
        description: "The HP EliteBook 840 G10, a premium refurbished laptop designed for the modern professional. This business-class machine offers reliable performance and portability, perfect for remote work or office tasks. With its 14-inch display and powerful internals, it delivers a seamless computing experience for everyday use.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteBook 840 G10\n\nPROCESSOR:\nIntel® Core™ i5-1345U\n\nPROCESSOR SPEED:\n1.60GHz\n\nPROCESSOR CORES - THREADS:\n10 Cores - 12 Threads\n\nMEMORY:\n16GB DDR5\n\nSTORAGE:\n256GB NVMe Solid-State Drive\n\nGRAPHICS:\nIntel® Iris® Xe Graphics eligible\n\nDISPLAY:\n14\" Full HD\nLED-backlit\n16:9 Aspect Ratio\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nHD with Bang & Olufsen\nIntegrated stereo speakers\nWEBCAM:\nHD webcam\n\nNETWORKING:\nWi-Fi\nBluetooth 5.3\n\nPORTS:\n2 x USB 3.0\n2 x Type C\n1 x HDMI\n1 x Headphone / Microphone Combo Jack\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP ELITEBOOK 840 G10\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 14950.00,
        images: {
            "REFURBISHED - HP ELITEBOOK 840 G10 - I5 13TH GEN - 16GB DDR5 - 265GB NVMe - 14INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/hpelitebook840g10laptop-2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/72c24b5797.webp",
            "https://localtechza.co.za/images/Laptops/03c2a60c53.webp",
            "https://localtechza.co.za/images/Laptops/16a26c511c.webp"
        ],
        options: [],
        category: "Laptops",
        status: "out"
    },

    {
        id: 45,
        handle: "refurbished-hp-zbook-firefly-15-g8-i7-11th-gen-32gb-ddr4-256gb-nvme-nvidia-t500-15-6-inch-laptop-autocad-workstation",
        title: "REFURBISHED - HP ZBOOK FIREFLY 15 G8 - I7 11TH GEN - 32GB DDR4 - 256GB NVME - NVIDIA T500 - 15.6 INCH - LAPTOP - AUTOCAD WORKSTATION",
        description: "The HP ZBook Firefly 15 G8 is a powerful refurbished laptop built for professionals who need reliable performance on the go. Perfect for running demanding software like AutoCAD, this workstation combines a fast Intel processor with plenty of memory and speedy storage. Its compact design makes it ideal for engineers, designers and business users who require a portable yet capable machine.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nZbook Firefly 15 G8\n\nPROCESSOR:\nIntel® Core™ I7 1185G7\n12 MB Intel® Smart Cache\n\nPROCESSOR SPEED:\n3.00GHz\n\nPROCESSOR CORES - THREADS:\nCores: 4\nThreads: 8\n\nMEMORY:\n32GB DDR4\n\nSTORAGE:\n256GB NVME Solid-State Drive\n\nGRAPHICS:\nNVIDIA T500\n4GB GDDR6\n64-bit Memory Interface\nIntel® Iris® Xe Graphics\n\nDISPLAY:\n15.6\" HD\nLED-backlit\n16:9 Aspect Ratio\n\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nBang & Olufsen\n\nWEBCAM:\nYes\n\nNETWORKING:\nBluetooth\nWi-Fi\n\nPORTS:\n2 x USB 3.2\n1 x HDMI\n2 x Type-C\n1 x Headphone/Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP ZBOOK FIREFLY 15 G8\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 14950.00,
        images: {
            "REFURBISHED - HP ZBOOK FIREFLY 15 G8 - I7 11TH GEN - 32GB DDR4 - 256GB NVME - NVIDIA T500 - 15.6 INCH - LAPTOP - AUTOCAD WORKSTATION": "https://localtechza.co.za/images/Laptops/hpzbookfirefly15g8.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/87033247-6459387378.webp",
            "https://localtechza.co.za/images/Laptops/87033247-6856064271.webp",
            "https://localtechza.co.za/images/Laptops/87625921-8254744732.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 44,
        handle: "refurbished-dell-pro-14-plus-pb14250-ultra-5-235u-16gb-ddr5-256gb-nvme-14inch-laptop",
        title: "REFURBISHED - DELL PRO 14 PLUS PB14250 - ULTRA 5 235U - 16GB DDR5 - 256GB NVME - 14INCH - LAPTOP",
        description: "The Dell Pro 14 Plus PB14250 with Intel Core Ultra 5 235U is a mainstream commercial 14-inch business laptop designed for modern professionals and hybrid workers. It delivers AI-ready performance and robust security features to support productivity in today's business environment.\n\n\nREFURBISHED GRADE: Good condition used\n\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nPro 14 Plus PB14250\n\nPROCESSOR:\nIntel Core Ultra 5 235U\n\nBASE CLOCK:\n~2.0 GHz\n\nMAX BOOST FREQUENCY:\nup to 4.9 GHz\n\nSMRT CACHE:\n12 MB\n\nCORES & THREADS:\nTotal Cores: 12\nTotal Threads: 14\n\nMEMORY:\n16GB DDR5\n\nSTORAGE:\n256GB NVMe Solid State Drive\n\nDISPLAY:\n14inch Full HD+ (1920 × 1200)\nIPS LCD\nAnti-Glare\n300nits Brightness\n45% NTSC\n\nGRAPHICS CARD:\nIntel Graphics\n\nCAMERA:\nYes\n\nCONNECTIVITY:\nWireless & Bluetooth\n\nWi-Fi 7\nBluetooth\n\nPORTS / EXPANSION:\n2 × Thunderbolt 4 (USB-C, DisplayPort Alt Mode + Power Delivery)\n2 × USB-A 3.2 Gen 1\n1 × HDMI 2.1\n1 × combo audio jack\n\nSECURITY & MANAGEMENT:\nTPM 2.0 security chip\n\nBATTERY & POWER:\n3-cell, ~45 Wh battery\n65 W USB-C power adapter (ExpressCharge capable)\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\n\nWhat's in the box?\nDELL PRO 14 Plus PB14250\nCharger & Power Cable\n\n\nWARRANTY:\n12 months",
        price: 14950.00,
        images: {
            "REFURBISHED - DELL PRO 14 PLUS PB14250 - ULTRA 5 235U - 16GB DDR5 - 256GB NVME - 14INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/dellpro14pc14250refurbishedlaptop77.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/345.webp",
            "https://localtechza.co.za/images/Laptops/567.webp",
            "https://localtechza.co.za/images/Laptops/789.webp",
            "https://localtechza.co.za/images/Laptops/765.webp"
        ],
        options: [],
        category: "Laptops"
    },

    {
        id: 43,
        handle: "refurbished-dell-latitude-7420-i7-11th-gen-32gb-lpddr4-512gb-nvme-14-inch-laptop",
        title: "REFURBISHED - DELL LATITUDE 7420 - I7 11TH GEN - 32GB LPDDR4 - 512GB NVME - 14 INCH - LAPTOP",
        description: "The Dell Latitude 7420, a premium refurbished laptop built for business professionals who demand reliability and performance. This compact 14-inch machine features an 11th generation Intel Core i7 processor and 32GB of memory, making it perfect for office tasks, remote work, and everyday productivity.\n\n\nREFURBISHED GRADE: Good condition used\n\n\nSPECIFICATIONS:\n\nMAKE:\nDell\n\nMODEL:\nLatitude 7420\n\nCPU:\nIntel® Core™ i7-1185G7\n\n12 MB Intel® Smart Cache\n\n3.00GHz\n\n4 Cores 8 Threads\n\nRAM:\n32GB LPDDR4\n\nSSD:\n512GB NVMe Solid-State Drive\n\nGPU:\nIntel® Iris® Xe Graphics\n\nDISPLAY:\n14\"\n\nLED-backlit\n\n16:9 Aspect Ratio\n\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nMaxxAudio Pro\n\nWaves\n\nWEBCAM:\nYes\n\nNETWORKING:\nBluetooth\n\nWi-Fi 6\n\nPORTS:\n1 x USB 3.2\n\n1 x Type-C\n\n1 x Type-C Charging\n\n1 x HDMI\n\n1 x Headphone/Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\n\nWhat's in the box?\n\nDell Latitude 7420\nCharger & Power Cable\n\n\nWARRANTY:\n12 Months",
        price: 12950.00,
        images: {
            "REFURBISHED - DELL LATITUDE 7420 - I7 11TH GEN - 32GB LPDDR4 - 512GB NVME - 14 INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/delllatitude7420-1-2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/delllatitude74201.webp",
            "https://localtechza.co.za/images/Laptops/delllatitude74203.webp",
            "https://localtechza.co.za/images/Laptops/delllatitude742077.webp"
        ],
        options: [],
        category: "Laptops",
        status: "out"
    },

    {
        id: 42,
        handle: "refurbished-dell-latitude-3540-i7-13th-gen-16gb-ddr4-512gb-nvme-15-6-inch-laptop",
        title: "REFURBISHED - DELL LATITUDE 3540 - I7 13TH GEN - 16GB DDR4 - 512GB NVME - 15.6 INCH - LAPTOP",
        description: "The Dell Latitude 3540 is a reliable and efficient laptop perfect for everyday productivity and business tasks. This refurbished desktop PC offers great value with a powerful processor, ample memory, and fast storage, making it an ideal choice for students and professionals alike.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nLatitude 3540\n\nPROCESSOR:\nIntel® Core™ i7-1355U\n\nPROCESSOR SPEED:\n1.70GHz\n\nPROCESSOR CORES - THREADS:\n10 Cores - 12 Threads\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n512GB NVMe Solid-State Drive\n\nGRAPHICS:\nIntel® Iris® Xe Graphics\n\nDISPLAY:\n15.6\" HD\nLED-backlit\n16:9 Aspect Ratio\n\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nYes HD\n\nWEBCAM:\nYes\n\nNETWORKING:\nBluetooth\nWi-Fi\n\nPORTS:\n3 x USB 3.1\n1 x HDMI\n1 x Type-C\n1 x Headphone/Microphone combo port\nLAN\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Latitude 3540\nPower Cable & Charger\n\nWARRANTY:\n12 Months",
        price: 12950.00,
        images: {
            "REFURBISHED - DELL LATITUDE 3540 - I7 13TH GEN - 16GB DDR4 - 512GB NVME - 15.6 INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/delllatitude3540laptoprefurbished-9f79a447-a9e8-4f84-a37d-b95cd502b48-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/delllatitude3540laptoprefurbished1.webp",
            "https://localtechza.co.za/images/Laptops/delllatitude3540laptoprefurbished2.webp",
            "https://localtechza.co.za/images/Laptops/delllatitude3540laptoprefurbished5.webp",
            "https://localtechza.co.za/images/Laptops/delllatitude3540laptoprefurbished4.webp"
        ],
        options: [],
        category: "Laptops",
        status: "out"
    },

    
    {
        id: 40,
        handle: "refurbished-hp-probook-650-g8-i5-11th-gen-16gb-ddr4-256gb-nvme-15-6-inch-laptop",
        title: "REFURBISHED - HP PROBOOK 650 G8 - I5 11TH GEN - 16GB DDR4 - 256GB NVME - 15.6 INCH - LAPTOP",
        description: "A reliable and efficient laptop perfect for work, study, and everyday computing. This HP ProBook 650 G8 combines solid performance with a familiar design, making it a great choice for users who need a dependable machine for productivity tasks. With its Intel processor and ample memory, you can handle multiple applications smoothly, whether you are browsing the web, working on documents, or managing emails.\n\n\nREFURBISHED GRADE: Good condition used\n\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nProBook 650 G8\n\nPROCESSOR:\nIntel Core i5 1135G7\n\nPROCESSOR SPEED:\n2.40GHz\n\nPROCESSOR CORES - THREADS:\n4 Cores - 8 Threads\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n256GB NVMe Solid-State Drive\n\nGRAPHICS:\nIntel Iris Xe Graphics\n\nDISPLAY:\n15.6\" HD\nLED-backlit\n16:9 Aspect Ratio\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nYes\n\nWEBCAM:\nHD webcam\n\nNETWORKING:\nEthernet\nWi-Fi\nBluetooth\n\nPORTS:\n3 x USB 3.0\n1 x Type C\n1 x HDMI\n1 x Headphone / Microphone Combo Jack\nDC-in jack\n1 x LAN Port\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\n\nWhat's in the box?\nHP ProBook 650 G8\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 9500.00,
        images: {
            "REFURBISHED - HP PROBOOK 650 G8 - I5 11TH GEN - 16GB DDR4 - 256GB NVME - 15.6 INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/hpprodesk650g8laptoprefurbished.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/95369892-7394487000.webp",
            "https://localtechza.co.za/images/Laptops/95369892-7362361086.webp",
            "https://localtechza.co.za/images/Laptops/95369892-8706816791.webp",
            "https://localtechza.co.za/images/Laptops/95369892-0732134195.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 39,
        handle: "refurbished-hp-probook-450-g8-i5-11th-gen-16gb-ddr4-256gb-nvme-ssd-15-6-inch-laptop",
        title: "REFURBISHED - HP PROBOOK 450 G8 - I5 11TH GEN - 16GB DDR4 - 256GB NVME SSD - 15.6 INCH - LAPTOP",
        description: "The HP ProBook 450 G8 is a premium business laptop engineered for professionals who need reliable performance, modern security, and exceptional productivity. Powered by 11th Generation Intel® Core™ processors, fast DDR4 memory, and high-speed NVMe SSD storage, it effortlessly handles multitasking, Microsoft Office applications, web browsing, video conferencing, and demanding business workloads.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nProBook 450 G8\n\nPROCESSOR:\nIntel® Core™ I5 1135G7\n\nPROCESSOR SPEED:\n2.40GHz\n8 MB Intel® Smart Cache\n\nPROCESSOR CORES - THREADS:\n4 Cores\n8 Threads\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n256GB NVMe Solid-State Drive\n\nGRAPHICS:\nIntel® Iris® Xe Graphics\n\nDISPLAY:\n15.6\" HD\nLED-backlit\n\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nHD Audio\nIntegrated stereo speakers\n\nWEBCAM:\nHD webcam\n\nNETWORKING:\nWi-Fi\nBluetooth\n\nPORTS:\n2 x USB 3.0\n1 x Headphone / Microphone Combo Jack\n1 x Type-C\nDC-in jack\nLAN Port\nHDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP ProBook 450 G8\nCharger & Power Cable\n\nWARRANTY:\n12 Month",
        price: 8950.00,
        images: {
            "REFURBISHED - HP PROBOOK 450 G8 - I5 11TH GEN - 16GB DDR4 - 256GB NVME SSD - 15.6 INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/hpprobook450g8.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/89135234-6725060400.webp",
            "https://localtechza.co.za/images/Laptops/87467129-6148639409.webp",
            "https://localtechza.co.za/images/Laptops/100207288-7516789318.webp"
        ],
        options: [],
        category: "Laptops",
        status: "out"
    },

    {
        id: 38,
        handle: "refurbished-hp-elitebook-850-g8-i5-11th-gen-16gb-ddr4-256gb-nvme-15-6-inch-laptop",
        title: "REFURBISHED - HP ELITEBOOK 850 G8 - I5 11TH GEN - 16GB DDR4 - 256GB NVME - 15.6 INCH - LAPTOP",
        description: "Introducing a reliable and powerful laptop designed for business and everyday use. The HP EliteBook 850 G8 delivers solid performance with its latest generation processor, making it perfect for office tasks, multitasking and home computing. This refurbished unit offers great value for those seeking a dependable machine with modern features.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nMAKE:\nHP\n\nMODEL:\nEliteBook 850 G8\n\nCPU:\nIntel® Core™ i5-1145G7\n\nRAM:\n16GB DDR4\n\nSSD:\n256GB NVMe Solid-State Drive\n\nGPU:\nIntel® Iris® Xe Graphics\n\nDISPLAY:\n15.6\" HD\nLED-backlit\n16:9 Aspect Ratio\n\nGRAPHICS:\nIntel® Iris® Xe Graphics\n\nAUDIO:\nBang & Olufsen\n\nWEBCAM:\nHD webcam\n\nNETWORKING:\nWiFi\nBluetooth\n\nPORTS:\n2 x USB 3.2\n1 x Headphone / Microphone Combo Jack\n2 x Type-C\nHDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP EliteBook 850 G8\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 8950.00,
        images: {
            "REFURBISHED - HP ELITEBOOK 850 G8 - I5 11TH GEN - 16GB DDR4 - 256GB NVME - 15.6 INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/hpelitebook850g8laptoprefurbished.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/hpelitebook850g8laptoprefurbished2.webp",
            "https://localtechza.co.za/images/Laptops/hpelitebook850g8laptoprefurbished1.webp",
            "https://localtechza.co.za/images/Laptops/hpelitebook850g8laptoprefurbished3.webp"
        ],
        options: [],
        category: "Laptops",
        status: "out"
    },

    {
        id: 37,
        handle: "refurbished-hp-elitebook-840-g8-i5-11th-gen-16gb-ddr4-256gb-nvme-14-inch-laptop",
        title: "REFURBISHED - HP ELITEBOOK 840 G8 - I5 11TH GEN - 16GB DDR4 - 256GB NVME - 14 INCH - LAPTOP",
        description: "The HP EliteBook 840 G8 is a premium business-class laptop designed for professionals who demand performance, portability and reliability. Featuring an 11th Generation Intel Core processor, a sleek aluminium design and a 14-inch HD display, it delivers an excellent balance of productivity and mobility.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteBook 840 G8\n\nPROCESSOR:\nIntel® Core™ i5-1145G7\n\nPROCESSOR SPEED:\n2.60GHz\n\nPROCESSOR CORES - THREADS:\n4 Cores - 8 Threads\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n256GB NVMe Solid-State Drive\n\nGRAPHICS:\nIntel® Iris® Xe Graphics\n\nDISPLAY:\n14\" Full HD\nLED-backlit\n16:9 Aspect Ratio\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nHD with Bang & Olufsen\nIntegrated stereo speakers\nWEBCAM:\nHD webcam\n\nNETWORKING:\nWi-Fi\nBluetooth\n\nPORTS:\n2 x USB 3.0\n2 x Type C\n1 x Headphone / Microphone Combo Jack\nDC-in jack\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nBOX CONTENTS:\nWhat's in the box?\nHP ELITEBOOK 840 G8\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 8950.00,
        images: {
            "REFURBISHED - HP ELITEBOOK 840 G8 - I5 11TH GEN - 16GB DDR4 - 256GB NVME - 14 INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/hpelitebook840g8laptoprefurbished-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/hpelitebook840g8laptoprefurbished2.webp",
            "https://localtechza.co.za/images/Laptops/hpelitebook840g8laptoprefurbished1.webp",
            "https://localtechza.co.za/images/Laptops/hpelitebook840g8laptoprefurbished3.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 36,
        handle: "refurbished-hp-elitebook-830-g7-i7-10th-gen-16gb-ddr4-256gb-nvme-13-3inch-laptop",
        title: "REFURBISHED - HP ELITEBOOK 830 G7 - I7 10TH GEN - 16GB DDR4 - 256GB NVME - 13.3INCH - LAPTOP",
        description: "The HP EliteBook 830 G7 is a premium refurbished laptop built for business professionals who need reliable performance on the go. Featuring a powerful 10th generation Intel Core i7 processor and a compact 13.3-inch display, it delivers smooth multitasking and efficiency for everyday office tasks.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteBook 830 G7\n\nPROCESSOR:\nIntel® Core™ I7 10610U\n\nPROCESSOR SPEED:\n1.80GHz\n8 MB Intel® Smart Cache\n\nPROCESSOR CORES - THREADS:\n4 Cores\n8 Threads\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n256GB NVMe Solid-State Drive\n\nGRAPHICS:\nIntel® UHD Graphics\n\nDISPLAY:\n13.3\" HD\nLED-backlit\n\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nHD Audio\nIntegrated stereo speakers\n\nWEBCAM:\nHD webcam\n\nNETWORKING:\nWi-Fi\nBluetooth\n\nPORTS:\n1 x USB 3.0\n1 x Headphone / Microphone Combo Jack\n1 x Type-C\nDC-in jack\nHDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP ELITEBOOK 830 G7\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 7950.00,
        images: {
            "REFURBISHED - HP ELITEBOOK 830 G7 - I7 10TH GEN - 16GB DDR4 - 256GB NVME - 13.3INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/hpelitebook840g7laptop11.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/89315830-9110769314.webp",
            "https://localtechza.co.za/images/Laptops/87983584-4908456046.webp",
            "https://localtechza.co.za/images/Laptops/89315830-8535641983.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 35,
        handle: "refurbished-hp-probook-440-g9-i3-12th-gen-16gb-ddr4-256gb-nvme-14-inch-laptop",
        title: "REFURBISHED - HP PROBOOK 440 G9 - I3 12TH GEN - 16GB DDR4 - 256GB NVME - 14 INCH - LAPTOP",
        description: "A refurbished HP ProBook 440 G9 laptop offers the perfect blend of portability and performance for business and everyday use. Powered by an Intel Core i3 12th Gen processor with 16GB of DDR4 memory and a 256GB NVMe SSD, this 14-inch device delivers reliable speed and responsiveness for work, study, or home use.\n\nCONDITION/GRADE:\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nMAKE:\nHP\n\nMODEL:\nProBook 440 G9\n\nCPU:\nIntel® Core™ I3 1215U\n\nRAM:\n16GB DDR4\n\nSSD:\n256GB NVMe Solid-State Drive\n\nGPU:\nIntel® UHD Graphics for 12th Gen\n\nSCREEN SIZE:\n14\"\n\nDISPLAY TYPE:\nHD LED-backlit\n\nOPTICAL DRIVE:\nNone\n\nAUDIO:\nHD Audio Integrated stereo speakers\n\nWEB CAMERA:\nHD webcam\n\nNETWORKING:\nWi-Fi Bluetooth 5.2\n\nPORTS:\n2 x USB 3.0\n1 x Headphone / Microphone Combo Jack\n1 x Type-C\n1 x LAN Port\nDC-in jack\nHDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nBOX CONTENTS:\n\nWhat's in the box?\nHP ProBook 440 G9\nCharger & Power Cable\n\nWARRANTY:\n\n12 Months",
        price: 6950.00,
        images: {
            "REFURBISHED - HP PROBOOK 440 G9 - I3 12TH GEN - 16GB DDR4 - 256GB NVME - 14 INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/2.webp",
            "https://localtechza.co.za/images/Laptops/3.webp",
            "https://localtechza.co.za/images/Laptops/4.webp"
        ],
        options: [],
        category: "Laptops",
        status: "out"
    },

    
    

    // =====================
    // Mini PCs
    // =====================
    {
        id: 84,
        handle: "refurbished-lenovo-thinkcentre-neo-50q-gen-4-mini-pc-i5-13th-gen-16gb-ddr4-512gb-nvme-mini-pc",
        title: "REFURBISHED - LENOVO THINKCENTRE NEO 50Q GEN 4 MINI PC - I5 13TH GEN - 16GB DDR4 - 512GB NVME - MINI PC",
        description: "The Lenovo ThinkCentre Neo 50q Gen 4 Mini PC is a compact and efficient business computer designed for reliable everyday performance. Perfect for modern offices, home workstations, or small workspaces, this refurbished desktop offers powerful Intel processing and fast SSD storage in a space-saving design.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND & MODEL:\nLenovo ThinkCentre Neo 50q Gen 4\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nIntel® Core™ i5-13420H\n\nPROCESSOR CORES – THREADS:\nCores: 8\nThreads: 12\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n500GB NVMe Solid State Drive\n\nGRAPHICS:\nIntel® UHD Graphics for 13th Gen Intel® Processors\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\nWiFi\n\nPORTS & CONNECTIVITY:\nFront Ports\n1 × USB 3.2 Gen 1\n1 × USB-C (Gen 1)\n1 × Headset jack \nRear Ports\n4 × USB 3.2 Gen 1\n1 x DisplayPort\n1 x HDMI\n1 x RJ-45 Ethernet \n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre Neo 50Q GEN 4\nPower Cable\n\nWARRANTY:\n12 months",
        price: 9950.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE NEO 50Q GEN 4 MINI PC - I5 13TH GEN - 16GB DDR4 - 512GB NVME - MINI PC": "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentreneo50qgen4minipc1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentreneo50qgen4minipc33.webp",
            "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentreneo50qgen4minipc32.webp",
            "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentreneo50qgen4minipc2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentreneo50qgen4minipc.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 81,
        handle: "refurbished-dell-optiplex-7010-plus-sff-i7-13th-gen-16gb-ddr5-512gb-nvme-4gb-amd-radeon-rx-6500-computer",
        title: "REFURBISHED - DELL OPTIPLEX 7010 PLUS SFF - I7 13TH GEN - 16GB DDR5 - 512GB NVME - 4GB AMD RADEON RX 6500 - COMPUTER",
        description: "The Dell OptiPlex 7010 PLUS SFF is a powerful and compact business desktop that delivers reliable performance for work and everyday tasks. Featuring a fast Intel Core i7 processor, 16GB of DDR5 memory and a speedy 512GB NVMe SSD, this system is ready to handle your productivity needs with ease.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 7010 PLUS\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i7-13700\n\nBASE FREQUENCY:\n2.10 GHz\n\nMAX TURBO FREQUENCY:\n5.20 GHz\n\nCORES – THREADS:\n16 Cores\n24 Threads\n\nRAM:\n16GB DDR5\n\nSSD:\n512GB NVMe Solid State Drive\n\nGPU:\nAMD Radeon RX 6500\n\nIntel® UHD Graphics 770\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 3.0\n2 x USB 2.0\nHeadphone/Microphone combo port\n1 x LAN Port\n3 x DisplayPorts\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell OptiPlex 7010 SFF\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 15950.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 7010 PLUS SFF - I7 13TH GEN - 16GB DDR5 - 512GB NVME - 4GB AMD RADEON RX 6500 - COMPUTER": "https://localtechza.co.za/images/Desktop%20PCs/delloptiplex7010plus.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/delloptiplex7010plus2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/delloptiplex7010plus1.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/delloptiplex7010plus3.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 80,
        handle: "dell-optiplex-7020-sff-i5-14th-gen-16gb-ddr5-512gb-nvme-computer-demo",
        title: "DELL OPTIPLEX 7020 SFF - I5 14TH GEN - 16GB DDR5 - 512GB NVME - COMPUTER - DEMO",
        description: "The Dell OptiPlex 7020 SFF is a compact and dependable business desktop designed for everyday office work, productivity, multitasking, and professional applications. Its Small Form Factor design makes it an excellent choice for workplaces where desk space is limited.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 7020\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ I5 14500\n\n24 MB Intel® Smart Cache\n\nBASE FREQUENCY:\n2.50 GHz\n\nMAX TURBO FREQUENCY:\n5.00 GHz\n\nPERFORMANCE-CORE FREQUENCY:\n5.00 GHz\n\nCORES – THREADS:\n14 Cores\n20 Threads\n\nRAM:\n16GB DDR5\n\nSSD:\n512GB NVMe Solid State Drive\n\nGPU:\nIntel® UHD Graphics 770\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\nWi-Fi\n\nPORTS:\n4 x USB 3.0\n2 x USB 2.0\nHeadphone/Microphone combo port\n1 x LAN Port\n1 x Type-C\n1 x DisplayPorts\n1 x HDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell OptiPlex 7020 SFF\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 13950.00,
        images: {
            "DELL OPTIPLEX 7020 SFF - I5 14TH GEN - 16GB DDR5 - 512GB NVME - COMPUTER - DEMO": "https://localtechza.co.za/images/Desktop%20PCs/1e49abeb466247dee6c3b385564d8903c48c4271-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/8d305a7fac.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/359e25fe9e.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 73,
        handle: "refurbished-5-x-hp-elitedesk-705-g4-mini-pc-amd-ryzen-3-pro-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - 5 X HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 3 PRO - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "Refurbished HP EliteDesk 705 G4 Mini PC for sale. This compact desktop computer offers reliable AMD Ryzen 3 Pro performance with 8GB DDR4 memory and 256GB SSD storage, perfect for home offices and everyday computing tasks.\n\nCONDITION/GRADE: \n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS: \n\nMAKE:\nHP\n\nMODEL:\nEliteDesk 705 G4\n\nFORM FACTOR:\nMini PC\n\nCPU:\nAMD Ryzen 3 Pro 2200G\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB\n\nGPU:\nIntegrated Radeon Vega 8 Graphics\n\nDISPLAY:\nNo Monitor\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nCONNECTIVITY:\nEthernet LAN\n\nPORTS:\n6 x USB 3.0\n1 x Type-C\n1 x Headphone/Microphone combo port\n1 x LAN Port\n2 x Display Port\n\nWhat's in the box?\n\n5 x HP EliteDesk 705 G4\n5 x Power Unit & Power Cable \n\nWARRANTY:\n12 Months",
        price: 12000.00,
        images: {
            "REFURBISHED - 5 X HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 3 PRO - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpdesk705g-gg-1-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/ryzen-amd-hp-400-g4-1048-x-1048-px.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hp-800-g3-mini.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk705g41.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "draft"
    },

    {
        id: 72,
        handle: "refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-3-pro-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 3 PRO - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "A compact and efficient desktop perfect for home offices, small businesses, and everyday computing. This refurbished HP EliteDesk model delivers reliable performance with an AMD Ryzen processor and fast SSD storage, making it an ideal choice for users seeking a space-saving solution without compromising on speed.\n\n\nREFURBISHED GRADE: Good condition used\n\n\nSPECIFICATIONS:\nMAKE:\nHP\n\nMODEL:\nEliteDesk 705 G4\n\nFORM FACTOR:\nMini PC\n\nCPU:\nAMD Ryzen 3 Pro 2200G\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB\n\nGPU:\nIntegrated Radeon Vega 8 Graphics\n\nDISPLAY:\nNo Monitor\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n6 x USB 3.0\n1 x Type-C\n1 x Headphone/Microphone combo port\n1 x LAN Port\n2 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\n\nWhat's in the box?\nHP EliteDesk 705 G4\nPower Unit & Power Cable\n\nWARRANTY:\n12 Months",
        price: 3500.00,
        images: {
            "REFURBISHED - HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 3 PRO - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk705g42.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/ryzen-amd-hp-400-g4-1048-x-1048-px.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hp-800-g3-mini.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk705g41.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 71,
        handle: "refurbished-hp-elitedesk-705-g5-mini-pc-amd-ryzen-3-pro-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP ELITEDESK 705 G5 MINI PC - AMD RYZEN 3 PRO - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "A compact and efficient desktop perfect for office administration, POS systems, and everyday home or small office use. This refurbished HP EliteDesk Mini PC delivers reliable AMD PRO performance in a space-saving design.\n\n\nREFURBISHED GRADE: Good condition used\n\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteDesk 705 G5\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nAMD Ryzen 3 Pro 3200G\n\nPROCESSOR SPEED:\n3.60GHz\n\nPROCESSOR CORES – THREADS:\n4 Cores – 4 Threads\n\nMEMORY:\n8GB DDR4\n\nSTORAGE:\n256GB Solid State Drive\n\nGRAPHICS:\nIntegrated Radeon Vega 8 Graphics\n\nDISPLAY:\nNo Monitor\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n6 x USB 3.0\n1 x Type-C\n1 x Headphone/Microphone combo port\n1 x LAN Port\n2 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\n\nWhat's in the box?\nHP EliteDesk 705 G5\nPower Unit & Power Cable\n\n\nWARRANTY:\n12 Months",
        price: 3500.00,
        images: {
            "REFURBISHED - HP ELITEDESK 705 G5 MINI PC - AMD RYZEN 3 PRO - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk705g42.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk705g41.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hp-800-g3-mini.webp",
            "https://localtechza.co.za/images/Mini%20PCs/ryzen-amd-hp-400-g4-1048-x-1048-px.webp",
            "https://localtechza.co.za/images/Mini%20PCs/ssss.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "draft"
    },

    {
        id: 70,
        handle: "refurbished-hp-elitedesk-705-g5-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP ELITEDESK 705 G5 MINI PC - AMD RYZEN 5 PRO - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The HP EliteDesk 705 G5 Mini PC is a compact and efficient desktop perfect for office administration, home computing, and everyday tasks. Its small Mini form factor makes it an ideal space-saving solution for any desk setup, while the AMD Ryzen 5 PRO processor delivers reliable performance for word processing, web browsing and multitasking.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteDesk 705 G5\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nAMD Ryzen 5 Pro 3400G\n\nPROCESSOR SPEED:\n3.70GHz\n\nPROCESSOR CORES – THREADS:\n4 Cores – 8 Threads\n\nMEMORY:\n8GB DDR4\n\nSTORAGE:\n256GB Solid State Drive\n\nGRAPHICS:\nRadeon Vega 11 Graphics\n\nDISPLAY:\nNo Monitor\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n6 x USB 3.0\n1 x Type-C\n1 x Headphone/Microphone combo port\n1 x LAN Port\n2 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP EliteDesk 705 G5\nPower Unit & Power Cable\n\nWARRANTY:\n12 Months",
        price: 3800.00,
        images: {
            "REFURBISHED - HP ELITEDESK 705 G5 MINI PC - AMD RYZEN 5 PRO - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk705g42.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hp-800-g3-mini.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk705g41.webp",
            "https://localtechza.co.za/images/Mini%20PCs/ryzen-amd-hp-400-g4-1048-x-1048-px.webp",
            "https://localtechza.co.za/images/Mini%20PCs/ssss.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "out"
    },

    {
        id: 69,
        handle: "refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 5 PRO - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The HP EliteDesk 705 G4 Mini PC is a compact, reliable desktop designed for office productivity, administration, POS systems and everyday computing. Powered by an AMD Ryzen 5 processor and equipped with 8GB of DDR4 memory and a 256GB SSD, it offers solid performance in a space-saving Mini form factor.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteDesk 705 G4\n\nFORM FACTOR:\nMini PC\n\nCPU:\nAMD Ryzen 5 Pro 2400G\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB\n\nGPU:\nRadeon Vega 11 Graphics\n\nNo Monitor:\nNo Monitor\n\nNone:\nOptical Drive\n\nEthernet LAN:\nNetworking\n\n6 x USB 3.0:\nPorts\n\n1 x Type-C:\nPorts\n\n1 x Headphone/Microphone combo port:\nPorts\n\n1 x LAN Port:\nPorts\n\n2 x Display Port:\nPorts\n\nWindows 11 Pro 64 Bit:\nOperating System\n\nWhat's in the box?\nHP EliteDesk 705 G4\nPower Unit & Power Cable\n\nWARRANTY:\n12 Months",
        price: 3800.00,
        images: {
            "REFURBISHED - HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 5 PRO - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk705g42.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk705g41.webp",
            "https://localtechza.co.za/images/Mini%20PCs/ryzen-amd-hp-400-g4-1048-x-1048-px.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hp-800-g3-mini.webp",
            "https://localtechza.co.za/images/Mini%20PCs/ssss.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "draft"
    },

    {
        id: 68,
        handle: "refurbished-lenovo-thinkcentre-m900-mini-pc-i5-6th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - LENOVO THINKCENTRE M900 MINI PC - I5 6TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The Lenovo ThinkCentre M900 is a compact and efficient mini PC that delivers solid everyday performance for home and office use. Perfect for general productivity, web browsing, and business applications, its space-saving design fits easily into any workspace.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nMAKE:\nLenovo\nMODEL:\nThinkCentre M900\nFORM FACTOR:\nMini PC\nCPU:\nIntel® Core™ i5-6400T\nSPEED:\n2.20GHz\nCORES – THREADS:\n4 Cores – 4 Threads\nRAM:\n8GB DDR4\nSSD:\n256GB Solid-State Drive\nGPU:\nIntel® HD Graphics 530\nDISPLAY:\nNo Monitor\nOPTICAL DRIVE:\nNone\nNETWORKING:\nEthernet LAN\nPORTS:\n6 x USB 3.0\n2 x DisplayPorts\n1 x LAN Port\n1 x Headphone/Microphone combo port\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre M900 Mini PC\nPower Unit & Power Cable\n\nWARRANTY:\n12 Months",
        price: 3200.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M900 MINI PC - I5 6TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/frontflat.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentrem70-910front2-1.webp",
            "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentrem900refurbishedminipc.webp",
            "https://localtechza.co.za/images/Mini%20PCs/rear.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "out"
    },

    {
        id: 67,
        handle: "refurbished-mecer-jupiter-h410-mini-pc-i3-10th-gen-8gb-ddr4-128gb-ssd-computer",
        title: "REFURBISHED - MECER JUPITER H410 MINI PC - I3 10TH GEN - 8GB DDR4 - 128GB SSD - COMPUTER",
        description: "Looking for a compact desktop that doesn't compromise on performance? The refurbished Mecer Jupiter H410 Mini PC is an excellent choice for modern workspaces. Powered by an Intel 10th Gen Core i3 processor and featuring a 128GB SSD, this mini PC delivers reliable speed and efficiency in a space-saving design. Perfect for office tasks, educational use, or as a versatile home computer, it combines modern connectivity with a sleek, low-profile form factor.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nMecer\n\nMODEL:\nJupiter H410\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nIntel® Core™ i3-10105\n\nPROCESSOR SPEED:\n3.70GHz\n\nPROCESSOR CORES – THREADS:\n4 Cores – 8 Threads\n\nMEMORY:\n8GB DDR4\n\nSTORAGE:\n128GB Solid State Drive\n\nGRAPHICS:\nIntel® UHD Graphics 630\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 3.0\n2 x USB 2.0\n1 x Type-C\n1 x Headphone/Microphone\n1 x LAN Port\n2 x Display Port\n1 x HDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nMecer Jupiter H410\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 3950.00,
        images: {
            "REFURBISHED - MECER JUPITER H410 MINI PC - I3 10TH GEN - 8GB DDR4 - 128GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/mecerth4101.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/mecerth410.webp",
            "https://localtechza.co.za/images/Mini%20PCs/mercerh610minipc.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 66,
        handle: "refurbished-hp-elitedesk-800-g3-mini-pc-i5-7th-gen-8gb-ddr4-500gb-hdd-computer",
        title: "REFURBISHED - HP ELITEDESK 800 G3 MINI PC - I5 7TH GEN - 8GB DDR4 - 500GB HDD - COMPUTER",
        description: "The HP EliteDesk 800 G3 Mini PC is a compact, reliable desktop perfect for everyday office tasks, web browsing and email. Its space-saving design fits easily into small workspaces and home setups, delivering practical performance in a tidy package.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteDesk 800 G3\n\nFORM FACTOR:\nMini PC\n\nCPU:\nIntel® Core™ i5-7400\n\nRAM:\n8GB DDR4\n\nSSD:\n500GB Hard Drive\n\nGPU:\nIntel® HD Graphics 630\n\nPORTS:\n6 x USB 3.0\n1 x Headphone/Microphone combo port\n1 x LAN Port\n2 x DisplayPorts\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP EliteDesk 800 G3\nPower Unit & Power Cable\n\nWARRANTY:\n12 Months",
        price: 3250.00,
        images: {
            "REFURBISHED - HP ELITEDESK 800 G3 MINI PC - I5 7TH GEN - 8GB DDR4 - 500GB HDD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g3minipcrefurbished1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hp-elitedesk-800-g4-mini-43259.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g3minipcrefurbished1-e2cf4c.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g3minipcrefurbished2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hp-800-g3-mini.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 65,
        handle: "refurbished-lenovo-thinkcentre-m910q-mini-pc-i5-6th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - LENOVO THINKCENTRE M910Q MINI PC - I5 6TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The Lenovo ThinkCentre M910q Tiny is a compact, business-class desktop PC designed for office environments, home offices, and space-saving workstations. Its ultra-compact design fits easily onto a desk or behind a monitor, while delivering reliable performance for everyday business applications, multitasking, web browsing, and general productivity.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre M910Q\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nIntel® Core™ i5-6400T\n\nPROCESSOR SPEED:\n2.20GHz\n\nPROCESSOR CORES – THREADS:\n4 Cores – 4 Threads\n\nMEMORY:\n8GB DDR4\n\nSTORAGE:\n256GB Solid-State Drive\n\nGRAPHICS:\nIntel® HD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n6 x USB 3.0\n2 x Display Ports\n1 x LAN Port\n1 x Headphone/Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre M910Q\nPower Unit & Power Cable\n\nWARRANTY:\n12 Months",
        price: 3650.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M910Q MINI PC - I5 6TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/frontflat.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentrem70-910front2-1.webp",
            "https://localtechza.co.za/images/Mini%20PCs/mldkt96023-1.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "draft"
    },

    {
        id: 64,
        handle: "refurbished-hp-elitedesk-800-g4-mini-pc-i5-8th-gen-8gb-ddr4-256gb-nvme-computer",
        title: "REFURBISHED - HP ELITEDESK 800 G4 MINI PC - I5 8TH GEN - 8GB DDR4 - 256GB NVME - COMPUTER",
        description: "The HP EliteDesk 800 G4 Mini PC is a compact, business-class desktop computer designed for professional environments, home offices and everyday computing. Its space-saving design makes it ideal for offices with limited desk space while delivering reliable performance for everyday business applications.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nBRAND:\nHP\n\nMODEL:\nEliteDesk 800 G4\n\nFORM FACTOR:\nMini PC\n\nCPU:\nIntel® Core™ i5-8400\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB NVMe\n\nGPU:\nIntel® UHD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nPORTS:\n6 x USB 3.0\n1 x Headphone/Microphone combo port\n2 x DisplayPort\n1 x Type-C\n1 x LAN Port\n\nCONNECTIVITY:\nEthernet LAN\n\nWhat's in the box?\nHP EliteDesk 800 G4\nPower Unit & Power Cable\n\nWARRANTY:\n12 Months",
        price: 4950.00,
        images: {
            "REFURBISHED - HP ELITEDESK 800 G4 MINI PC - I5 8TH GEN - 8GB DDR4 - 256GB NVME - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g4minipcrefurbished2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hp-elitedesk-800-g4-mini-43259.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hp-800-g3-mini.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g4minipcrefurbished.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g4minipcrefurbished1.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 61,
        handle: "refurbished-dell-optiplex-7010-mini-pc-i5-13th-gen-16gb-ddr4-512gb-nvme-computer",
        title: "REFURBISHED - DELL OPTIPLEX 7010 MINI PC - I5 13TH GEN - 16GB DDR4 - 512GB NVME - COMPUTER",
        description: "The Dell OptiPlex 7010 Micro is a powerful business-class Mini PC designed to deliver exceptional performance while taking up minimal desk space. Powered by 13th Generation Intel® Core™ processors, fast DDR4 memory, and high-speed NVMe SSD storage, it is ideal for modern offices, remote work, education, and commercial environments where reliability and efficiency are essential.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 7010\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nIntel® Core™ i5 13500T\n\nPROCESSOR SPEED:\n1.60GHz\nMax Turbo Frequency 4.60GHz\n24 MB Intel® Smart Cache\n\nPROCESSOR CORES – THREADS:\n14 Cores\n20 Threads\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n512GB NVMe Solid State Drive\n\nGRAPHICS:\nIntel® UHD Graphics 770\n\nDISPLAY:\nNo Monitor\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 3.0\n2 x USB 2.0\nHeadphone/Microphone combo port\n1 x RJ-45\n1 x DisplayPorts\n1 x HDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell OptiPlex 7010\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 9500.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 7010 MINI PC - I5 13TH GEN - 16GB DDR4 - 512GB NVME - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/screenshot2024-10-10134433.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/dell7010.webp",
            "https://localtechza.co.za/images/Mini%20PCs/screenshot2024-10-10134509.webp",
            "https://localtechza.co.za/images/Mini%20PCs/40297571dd38fe601d8d9eea5e731a69-1.webp"
        ],
        options: [],
        category: "Mini PCs",
    },

    {
        id: 60,
        handle: "lenovo-thinkcentre-neo-50q-gen-5-mini-pc-core-7-240h-16gb-ddr5-512gb-nvme-computer-demo",
        title: "LENOVO THINKCENTRE NEO 50Q GEN 5 MINI PC - CORE 7 240H - 16GB DDR5 - 512GB NVME - COMPUTER - DEMO",
        description: "The Lenovo ThinkCentre Neo 50q Gen 5 Mini PC delivers robust performance and reliability for modern workspaces. This compact desktop computer features a powerful Intel Core processor, ample DDR5 memory, and fast NVMe storage, making it an ideal choice for business productivity and everyday computing tasks.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre Neo 50q Gen 5\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nIntel® Core™ 7 processor 240H\n\nMEMORY:\n16GB DDR5\n\nSTORAGE:\n512GB NVMe Solid State Drive\n\nGRAPHICS:\nIntel® Graphics\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\nWiFi\n\nPORTS & CONNECTIVITY:\nFront Ports\n1 × USB 3.2 Gen 1\n1 × USB-C (Gen 1)\n1 × Headset jack\nRear Ports\n4 × USB 3.2 Gen 1\n1 x DisplayPort\n1 x HDMI\n1 x RJ-45 Ethernet\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre 50q Gen 5\nPower Cable & Charger\n\nWARRANTY:\n26 Months Onsite Warranty",
        price: 10500.00,
        images: {
            "LENOVO THINKCENTRE NEO 50Q GEN 5 MINI PC - CORE 7 240H - 16GB DDR5 - 512GB NVME - COMPUTER - DEMO": "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentreneo50qgen5.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentreneo50qgen51.webp",
            "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentreneo50qgen52.webp",
            "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentreneo50qgen53.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 59,
        handle: "refurbished-hp-elitedesk-800-g4-mini-pc-i5-8th-gen-8gb-ddr4-256gb-nvme-hp-le2202-lcd-computer-set-2",
        title: "REFURBISHED - HP ELITEDESK 800 G4 MINI PC - I5 8TH GEN - 8GB DDR4 - 256GB NVME - HP - LE2202 - LCD - COMPUTER SET",
        description: "The HP EliteDesk 800 G4 Mini PC is a compact, business-class desktop computer designed for reliable everyday performance in office and home environments. Its space-saving design makes it ideal for small workspaces, reception areas, and professional office setups. Suitable for administrative tasks, web browsing, email, and business applications, it delivers practical performance in a compact form factor.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteDesk 800 G4\n\nFORM FACTOR:\nMini PC\n\nCPU:\nIntel® Core™ i5-8400\n\nGPU:\nIntel® HD Graphics 630\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB NVMe\n\nPORTS:\n6 x USB 3.0\n1 x Headphone/Microphone combo port\n1 x RJ-45\n1 x DisplayPorts\n\nCONNECTIVITY:\nEthernet LAN\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY:\nScreen Size: 22 inch\nContrast Ratio: 1,000:1\nImage Brightness: 250 cd/m²\nColor Support: 16.7 Million Colors\n1 x VGA\n\nBOX CONTENTS:\nWhat's in the box?\nHP EliteDesk 800 G4 Mini PC\n22 Inch Screen\nDual Power Cable OR 2 X Single Power Cables\n1 x Diplay Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 5500.00,
        images: {
            "REFURBISHED - HP ELITEDESK 800 G4 MINI PC - I5 8TH GEN - 8GB DDR4 - 256GB NVME - HP - LE2202 - LCD - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/6666.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g3minipcrefurbished1-e2cf4c.webp",
            "https://localtechza.co.za/images/Mini%20PCs/55566.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g3minipcrefurbished2.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "draft"
    },

    {
        id: 58,
        handle: "refurbished-lenovo-thinkcentre-tio22d-m720q-i5-9th-gen-16gb-ddr4-256gb-nvme-22inch-all-in-one",
        title: "REFURBISHED - LENOVO THINKCENTRE TIO22D + M720Q - I5 9TH GEN - 16GB DDR4 - 256GB NVME - 22INCH - ALL IN ONE",
        description: "This refurbished Lenovo ThinkCentre all-in-one desktop combines a 22-inch display with a powerful compact PC, perfect for home offices and business setups. Featuring an Intel Core i5 processor, 16GB of DDR4 memory, and a 256GB NVMe SSD, this system delivers reliable performance while saving valuable desk space.\n\nCONDITION/GRADE:\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre M720Q\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nIntel® Core™ i5-9400T\n\nPROCESSOR SPEED:\n1.80GHz\n\nPROCESSOR CORES – THREADS:\n6 Cores – 6 Threads\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n256GB NVMe Solid-State Drive\n\nGRAPHICS:\nIntel® UHD Graphics 630\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n3 x USB 3.0\n1 x DisplayPort\n1 x VGA\n1 x LAN Port\n1 x Headphone/Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY SPECIFICATIONS:\nLenovo ThinkCentre Tiny-in-One (TIO) 22\nDisplay diagonal: 60,5 cm (22)\nDisplay type: LED\nDisplay resolution: 1920 x 1080 pixels\nNative aspect ratio: 16:9\nContrast ratio (typical): 1000:1\nDisplay brightness: 250 cd/m²\n\nBOX CONTENTS:\nWhat's in the box?\nLenovo ThinkCentre M720Q Mini Pc\nLenovo ThinkCentre Tiny-in-One (TIO) TIO22D\nPower unit & cable\n1 x FREE Wired Keyboard \n1 x FREE Wired Mouse \n\nWARRANTY:\nWARRANTY:\n12 Months",
        price: 6950.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE TIO22D + M720Q - I5 9TH GEN - 16GB DDR4 - 256GB NVME - 22INCH - ALL IN ONE": "https://localtechza.co.za/images/Mini%20PCs/lenovoti022drefurbishedm900-2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/desk-m720q-tiny-a003-1-1.webp",
            "https://localtechza.co.za/images/Mini%20PCs/lenovoti022drefurbishedm9001.webp",
            "https://localtechza.co.za/images/Mini%20PCs/lenovoti022drefurbishedm900.webp",
            "https://localtechza.co.za/images/Mini%20PCs/lenovothinkcentrem720qi58thgenminicomputerrefurbished-1.webp",
            "https://localtechza.co.za/images/Mini%20PCs/lenovom720q.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "draft"
    },

    {
        id: 34,
        handle: "refurbished-lenovo-thinkcentre-m80s-gen-3-sff-i5-12th-gen-16gb-ddr5-256gb-ssd-computer",
        title: "REFURBISHED - LENOVO THINKCENTRE M80S GEN 3 SFF - I5 12TH GEN - 16GB DDR5 - 256GB SSD - COMPUTER",
        description: "The Lenovo ThinkCentre M80s Gen 3 is a compact, modern enterprise desktop that delivers solid performance for daily productivity and multitasking. With its small form factor design and reliable Intel processor, it's a dependable choice for home offices and professional setups.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nMAKE:\nLenovo\n\nMODEL:\nThinkCentre M80s Gen 3\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-12400\n18 MB Intel® Smart Cache\nBase Frequency: 2.50GHz\nMax Turbo Frequency: 4.40GHz\n6 Cores\n12 Threads\n\nRAM:\n16GB DDR5\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nIntel® UHD Graphics 730\n\nDISPLAY:\nNo Monitor\n\nNETWORKING:\nEthernet LAN\nWi-Fi\nCabling technology - 10/100/1000Base-T(X)\n\nPORTS:\n2 x USB 2.0\n6 x USB 3.0\n1 x LAN Port\n1 x Headphone/Microphone combo port\n2 x Display Port\n1 x HDMI\n1 x Type-C\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre M80s Gen 3\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 9950.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M80S GEN 3 SFF - I5 12TH GEN - 16GB DDR5 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkcentrem80i510th.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkcentrem801.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/lenovothinkcentrem80sgen3.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "draft"
    },

    {
        id: 33,
        handle: "refurbished-dell-optiplex-5000-sff-i5-12th-gen-16gb-ddr4-256gb-nvme-computer",
        title: "REFURBISHED - DELL OPTIPLEX 5000 SFF - I5 12TH GEN - 16GB DDR4 - 256GB NVME - COMPUTER",
        description: "The Dell OptiPlex 5000 Small Form Factor (SFF) is an excellent entry-level desktop PC perfect for home offices and general productivity tasks. This refurbished unit delivers reliable Intel performance in a compact chassis, ideal for users seeking a capable and space‑saving computer. With a powerful processor and fast storage, it handles everyday computing with ease.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 5000\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-12500\n\n18 MB Intel® Smart Cache\n\nBase Frequency: 3.00GHz\nMax Turbo Frequency: 4.60GHz\n\n6 Cores – 12 Threads\n\nRAM:\n16GB DDR4\n\nSSD:\n256GB NVMe Solid State Drive\n\nGPU:\nIntel® UHD Graphics 770\n\nNone\n\nEthernet LAN\n\n5 x USB 3.0\n4 x USB 2.0\n1 x Type-C\nHeadphone/Microphone combo port\n1 x LAN Port\n2 x DisplayPorts\n\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell OptiPlex 5000\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 9950.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 5000 SFF - I5 12TH GEN - 16GB DDR4 - 256GB NVME - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/delloptiplex5000refurbisheddesktop2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/delloptiplex5000refurbisheddesktop.webp",
            "https://localtechza.co.za/images/Mini%20PCs/delloptiplex5000refurbisheddesktop1.webp",
            "https://localtechza.co.za/images/Mini%20PCs/delloptiplex5000refurbisheddesktop3.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 32,
        handle: "dell-optiplex-3090-mini-tower-refurbished-grade-good-condition-used",
        title: "Dell OptiPlex 3090 Mini Tower REFURBISHED GRADE: Good condition used",
        description: "The Dell OptiPlex 3090 Mini Tower is a reliable business-class desktop built for everyday productivity and office tasks. Powered by Intel 10th Gen processors, it delivers dependable performance in a compact tower design that fits neatly under any desk.\n\nCONDITION/GRADE:\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 3090\n\nFORM FACTOR:\nMini Tower\n\nPROCESSOR:\nIntel® Core™ i5-10505\n\nPROCESSOR SPEED:\n3.30GHz\n\nPROCESSOR CORES – THREADS:\n6 Cores – 12 Threads\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n256GB Solid State Drive\n\nGRAPHICS:\nIntel® UHD Graphics 630\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 3.0\n2 x USB 2.0\nHeadphone/Microphone combo port\n1 x LAN Port\n1 x DisplayPort\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Optiplex 3090\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 8250.00,
        images: {
            "Dell OptiPlex 3090 Mini Tower REFURBISHED GRADE: Good condition used": "https://localtechza.co.za/images/Mini%20PCs/delloptiplex3090mt1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/delloptiplex3090mt.webp",
            "https://localtechza.co.za/images/Mini%20PCs/delloptiplex3090mt2.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "draft"
    },

    {
        id: 31,
        handle: "refurbished-hp-elitedesk-800-g6-sff-i5-10th-gen-8gb-ddr4-256gb-nvme-computer",
        title: "REFURBISHED - HP ELITEDESK 800 G6 SFF - I5 10TH GEN - 8GB DDR4 - 256GB NVME - COMPUTER",
        description: "The HP EliteDesk 800 G6 SFF is a powerful, business-class desktop designed to deliver excellent performance, security, and reliability in professional environments. Featuring a compact Small Form Factor design, it offers an ideal balance between performance and space efficiency, making it suitable for modern offices and demanding business workloads.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteDesk 800 G6\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-10400\n\n12 MB Intel® Smart Cache\n\nCPU SPEED:\n2.90GHz\n\nCPU CORES – THREADS:\n6 Cores\n12 Threads\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB NVMe Solid-State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nOPTICAL DRIVE:\nNone\n\nDRIVE BAYS:\n1 x 3.5\"\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 2.0\n4 x USB 3.0\n1 x Headphone/Microphone combo port\n1 x LAN Port\n2 x DisplayPorts\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP EliteDesk 800 G6\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 6450.00,
        images: {
            "REFURBISHED - HP ELITEDESK 800 G6 SFF - I5 10TH GEN - 8GB DDR4 - 256GB NVME - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk805g6sffrefurbished3.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk805g6sffrefurbished.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk805g6sffrefurbished2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk805g6sffrefurbished1.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk805g6sffrefurbished33.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 30,
        handle: "refurbished-lenovo-thinkcentre-m920s-sff-i7-9th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - LENOVO THINKCENTRE M920S SFF - I7 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "Elevate your home office or small business setup with this reliable Lenovo ThinkCentre M920S desktop PC. Featuring a powerful Intel Core i7 processor and fast SSD storage, it delivers the performance you need for everyday tasks and multitasking. This refurbished unit offers excellent value for money, combining quality business-class engineering with modern connectivity. Perfect for users seeking a compact yet capable computer that fits seamlessly into any workspace.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre M920S\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i7-9700\n\nCPU SPEED:\n3.00GHz\n\nCORES – THREADS:\n8 Cores – 8 Threads\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nNETWORKING:\nEthernet LAN\n\nCabling technology:\n10/100/1000Base-T(X)\n\nPORTS:\n2 x USB 2.0\n6 x USB 3.0\n1 x LAN Port\n1 x Headphone/Microphone combo port\n1 x VGA\n2 x Display Ports\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre M920S SFF\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 5950.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M920S SFF - I7 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/75793726-9310806540.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/lenovom920ssff-1.webp",
            "https://localtechza.co.za/images/Mini%20PCs/lenovom920ssff1.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 29,
        handle: "refurbished-dell-vostro-3888-i5-10th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - DELL VOSTRO 3888 - I5 10TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The Dell Vostro 3888 is a dependable business desktop designed for office environments and everyday computing. Powered by 10th Generation Intel Core i5 processor, it delivers reliable performance for productivity, multitasking, and essential tasks.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nVostro 3888\n\nFORM FACTOR:\nMini Tower\n\nCPU:\nIntel Core i5-10400\n\nSPEED:\n2.90GHz\n\nCORES – THREADS:\n6 Cores – 12 Threads\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid-State Drive\n\nGPU:\nIntel UHD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nOPTICAL DRIVE:\nNo\n\nEXPANSION SLOTS:\n1 x PCI Express x1 (Gen 3.x) slots\n1 x PCI Express x16 (Gen 3.x) slots\n\nDRIVE BAYS:\n1 x 3.5\"\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 2.0\n4 x USB 3.2\n1 x RJ-45\n1 x HDMI\nHeadphone & Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Vostro 3888\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 5950.00,
        images: {
            "REFURBISHED - DELL VOSTRO 3888 - I5 10TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/dellvostro3888.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/dellvostro3888side.webp",
            "https://localtechza.co.za/images/Mini%20PCs/dellvostro3888side2.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 28,
        handle: "refurbished-dell-optiplex-3070-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - DELL OPTIPLEX 3070 SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The Dell OptiPlex 3070 Small Form Factor desktop is a reliable and efficient choice for everyday office work and home productivity. This compact PC delivers consistent performance with the Intel i5 processor and offers a space-saving design ideal for any workspace. Perfect for users seeking a refurbished desktop PC that balances performance and value.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 3070\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-9400T\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid-State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nPorts:\n4 x USB 2.0\n4 x USB 3.0\nHeadphone/Microphone combo port\n1 x LAN Port\n1 x HDMI 1.4\n1 x Display Port\n\nNetworking:\nEthernet LAN\nCabling technology - 10/100/1000Base-T(X)\n\nOperating System:\nWindows 11 Pro 64 Bit\n\nBox Contents:\nDell OptiPlex 3070 SFF\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 5950.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 3070 SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/delloptiplex3070sffrefurbisheddesktop.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/72514638-0531016866.webp",
            "https://localtechza.co.za/images/Mini%20PCs/72514638-7151331047.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 27,
        handle: "refurbished-hp-prodesk-400-g6-sff-i5-9th-gen-16gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP PRODESK 400 G6 SFF - I5 9TH GEN - 16GB DDR4 - 256GB SSD - COMPUTER",
        description: "Small form factor desktops are the smart choice for home offices and compact workspaces. This refurbished HP ProDesk 400 G6 delivers reliable performance for everyday productivity, office tasks, and home use, making it an excellent value addition to any setup.\n\nCONDITION/GRADE:\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nProDesk 400 G6\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-9400T\n\nPROCESSOR SPEED:\n1.80GHz\n\nPROCESSOR CORES – THREADS:\n6 Cores – 6 Threads\n\nRAM:\n16GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 2.0\n4 x USB 3.0\n1 x Headphone/Microphone combo port\n1 x VGA\n1 x LAN Port\n1 x DisplayPorts\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP ProDesk 400 G6\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 5950.00,
        images: {
            "REFURBISHED - HP PRODESK 400 G6 SFF - I5 9TH GEN - 16GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/76732177-7561750855.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/76732176-4017448670.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpprodesk400g5sffrefurbisheddesktop.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "draft"
    },

    {
        id: 26,
        handle: "refurbished-dell-optiplex-xe3-sff-i7-8th-gen-8gb-ddr4-256gb-nvme-computer",
        title: "REFURBISHED - DELL OPTIPLEX XE3 SFF - I7 8TH GEN - 8GB DDR4 - 256GB NVME - COMPUTER",
        description: "The Dell OptiPlex XE3 SFF is a compact Small Form Factor desktop designed for reliable office productivity and business applications. Powered by an 8th Generation Intel Core i7 processor, it delivers solid multitasking performance with 8GB of DDR4 memory and 256GB of fast NVMe storage.\n\n\nREFURBISHED GRADE: Good condition used\n\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex XE3\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i7-8700\n\nGPU:\nIntel® UHD Graphics 630\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB NVMe Solid-State Drive\n\nDISPLAY:\nNo Monitor\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nPORTS:\n4 x USB 2.0\n4 x USB 3.0\nHeadphone/Microphone combo port\n1 x LAN Port\nDisplay Port\n\nNETWORKING:\nEthernet LAN\nCabling technology - 10/100/1000Base-T(X)\n\nEXPANSION SLOTS:\n1 x PCI Express x1 slots\n1 x PCI Express x16 slots\n\n\nWhat's in the box?\nDell OptiPlex XE3\nPower Cable\n\n\nWARRANTY:\n12 Months",
        price: 5950.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX XE3 SFF - I7 8TH GEN - 8GB DDR4 - 256GB NVME - COMPUTER": "https://localtechza.co.za/images/Desktop%20PCs/71690081-1554169712.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/71690081-2610380239.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/71690081-0188276153.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/7ac555f42a.webp"
        ],
        options: [],
        category: "Desktop PCs"
    },

    {
        id: 25,
        handle: "refurbished-hp-elitedesk-800-g5-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP ELITEDESK 800 G5 SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "A refurbished HP EliteDesk 800 G5 Small Form Factor desktop delivers the performance and reliability you need for everyday business tasks. Powered by an Intel Core i5 processor and equipped with 8GB of RAM and a 256GB SSD, this compact PC is perfect for office work, home use, or as a capable entry-level workstation. \n\nCONDITION/GRADE: \n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS: \n\nBRAND: \n\nHP\n\nMODEL: \n\nEliteDesk 800 G5\n\nFORM FACTOR: \n\nSmall Form Factor\n\nPROCESSOR: \n\nIntel® Core™ i5-9400\n\nPROCESSOR SPEED: \n\n2.90GHz\n\nPROCESSOR CORES – THREADS: \n\n6 Cores – 6 Threads\n\nMEMORY: \n\n8GB DDR4\n\nSTORAGE: \n\n256GB Solid State Drive\n\nGRAPHICS: \n\nIntel® UHD Graphics 630\n\nDISPLAY: \n\nNo Monitor\n\nNETWORKING: \n\nEthernet LAN\n\nPORTS: \n\n4 x USB 2.0\n\n6 x USB 3.2\n\n1 x Headphone/Microphone combo port\n\n1 x LAN Port\n\n1 x VGA\n\n2 x DisplayPorts\n\n1 x Type-C\n\nOPERATING SYSTEM: \n\nWindows 11 Pro 64 Bit\n\nBOX CONTENTS: \n\nWhat's in the box?\n\nHP EliteDesk 800 G5\n\nPower Cable\n\nWARRANTY: \n\n12 Months",
        price: 5500.00,
        images: {
            "REFURBISHED - HP ELITEDESK 800 G5 SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpprodesk400g5sffrefurbisheddesktop.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hp-prodesk-400-g4-sff-ohne-opt-laufwerk-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/76732176-4017448670.webp",
            "https://localtechza.co.za/images/Mini%20PCs/76732177-7561750855.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 24,
        handle: "refurbished-hp-prodesk-400-g6-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP PRODESK 400 G6 SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The HP ProDesk 400 G6 SFF delivers reliable business performance in a compact design. Perfect for home offices or small workspaces, this refurbished desktop PC features an Intel Core i5 processor and fast SSD storage for smooth day-to-day computing.\n\n\nCONDITION/GRADE\nREFURBISHED GRADE: Good condition used\n\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nProDesk 400 G6\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-9400T\n\nCPU SPEED:\n1.70GHz\n\nCORES – THREADS:\n6 Cores – 6 Threads\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 2.0\n4 x USB 3.0\n1 x Headphone/Microphone combo port\n1 x VGA\n1 x LAN Port\n1 x DisplayPorts\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\n\nWhat's in the box?\nHP ProDesk 400 G6\nPower Cable\n\n\nWARRANTY:\n12 Months",
        price: 5500.00,
        images: {
            "REFURBISHED - HP PRODESK 400 G6 SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpprodesk400g5sffrefurbisheddesktop.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hp-prodesk-400-g4-sff-ohne-opt-laufwerk-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/76732177-7561750855.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 22,
        handle: "refurbished-hp-elitedesk-800-g4-sff-i5-8th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP ELITEDESK 800 G4 SFF - I5 8TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The HP EliteDesk 800 G4 SFF, a dependable workhorse designed for professional environments and everyday office tasks. This compact desktop delivers solid performance for spreadsheets, web browsing and multitasking, making it an ideal choice for home offices and small businesses.\n\n\nREFURBISHED GRADE: Good condition used\n\n\nSPECIFICATIONS:\nMAKE:\nHP\nMODEL:\nEliteDesk 800 G4\nFORM FACTOR:\nSmall Form Factor\nCPU:\nIntel® Core™ i5-8400T\nSPEED:\n1.70GHz\nCORES – THREADS:\n6 Cores – 6 Threads\nRAM:\n8GB DDR4\nSSD:\n256GB Solid State Drive\nGPU:\nIntel® UHD Graphics 630\nDISPLAY:\nNo Monitor\nEXPANSION SLOTS:\n1 x PCI Express x16\nDRIVE BAYS:\n1 x 2.5\"\nNETWORKING:\nEthernet LAN\nPORTS:\n4 x USB 2.0\n6 x USB 3.2\n1 x Headphone/Microphone combo port\n1 x LAN Port\n2 x DisplayPorts\n1 x Type-C\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\n\nWhat's in the box?\nHP EliteDesk 800 G4\nPower Cable\n\n\nWARRANTY:\n12 Months",
        price: 4950.00,
        images: {
            "REFURBISHED - HP ELITEDESK 800 G4 SFF - I5 8TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g4sffrefurbished.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g5desktoprefurbished.webp",
            "https://localtechza.co.za/images/Mini%20PCs/93072539-7655699842.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g5desktopcomputerrefurbished2.webp"
        ],
        options: [],
        category: "Mini PCs",
    },

    {
        id: 19,
        handle: "refurbished-dell-optiplex-3050-mini-tower-i5-7th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - DELL OPTIPLEX 3050 MINI TOWER - I5 7TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The Dell OptiPlex 3050 Mini Tower is a reliable business-class desktop computer designed for office environments and everyday productivity. Powered by a 7th Generation Intel Core processor, it offers practical performance, upgrade flexibility and a durable tower design.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nMAKE:\nDell\nMODEL:\nOptiPlex 3050\nFORM FACTOR:\nMicro Tower\nCPU:\nIntel® Core™ i5-7400\nRAM:\n8GB DDR4\nSSD:\n256GB\nGPU:\nIntel® HD Graphics 530\nCONNECTIVITY:\nEthernet LAN\n10/100/1000Base-T(X)\nPORTS:\n2 x Front USB 2.0\n2 x Rear USB 2.0\n2 x Front USB 3.0\n2 x Rear USB 3.0\n1 x LAN Port\n1 x Display Port\n1 x HDMI\nAudio Line-out\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell OptiPlex 3050\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 4250.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 3050 MINI TOWER - I5 7TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/3050.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/resized.webp",
            "https://localtechza.co.za/images/Mini%20PCs/delloptiplex3050refurbisheddesktop.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "out"
    },

    {
        id: 17,
        handle: "refurbished-hp-prodesk-600-g3-mini-pc-i5-7th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP PRODESK 600 G3 MINI PC - I5 7TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The HP ProDesk 600 G3 Mini PC is a compact and reliable desktop computer that delivers solid performance for everyday tasks. This refurbished business-class machine is perfect for home offices, students, or anyone needing a space-saving PC with a fast processor and SSD storage.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nProDesk 600 G3\n\nFORM FACTOR:\nMini PC\n\nCPU:\nIntel® Core™ i5-7400T\n\nCPU SPEED:\n2.40GHz\n\nCORES – THREADS:\n4 Cores – 4 Threads\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB\n\nGPU:\nIntel® HD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n6 x USB 3.0\n1 x Headphone/Microphone combo port\n1 x LAN Port\n1 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP ProDesk 600 G3\nPower Unit & Power Cable\n\nWARRANTY:\n12 Months",
        price: 3950.00,
        images: {
            "REFURBISHED - HP PRODESK 600 G3 MINI PC - I5 7TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/38102601-9882600717.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hp-800-g3-mini.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpprodesk600g3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/38102601-2163793443.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 10,
        handle: "refurbished-hp-elitedesk-800-g4-mini-pc-i5-8th-gen-8gb-ddr4-256gb-nvme-hp-le2202-lcd-computer-set",
        title: "REFURBISHED - HP ELITEDESK 800 G4 MINI PC - I5 8TH GEN - 8GB DDR4 - 256GB NVME - HP - LE2202 - LCD - COMPUTER SET",
        description: "A reliable and compact solution for your everyday computing needs. This refurbished HP EliteDesk 800 G4 Mini PC delivers efficient performance for office tasks, web browsing, and multimedia use. Its space-saving design makes it a versatile addition to any desk or entertainment setup, perfect for users seeking dependable performance in a small footprint.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nMAKE:\nHP\n\nMODEL:\nEliteDesk 800 G4\n\nFORM FACTOR:\nMini PC\n\nCPU:\nIntel® Core™ i5-8400\n\nCPU SPEED:\n2.80GHz\n\nCORES – THREADS:\n6 Cores – 6 Threads\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB NVMe Solid State Drive\n\nGPU:\nIntel® HD Graphics 630\n\nOPTICAL DRIVE:\nNone\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n6 x USB 3.0\n1 x Headphone/Microphone combo port\n1 x RJ-45\n1 x DisplayPorts\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY SPECIFICATIONS:\n\nDISPLAY:\nHP LE2202\nScreen Size: 22 inch\nContrast Ratio: 1,000:1\nImage Brightness: 250 cd/m²\nColor Support: 16.7 Million Colors\n1 x VGA\n\nWhat's in the box?\n\nHP EliteDesk 800 G4 Mini PC\n22 Inch Screen\nDual Power Cable OR 2 X Single Power Cables\n1 x Display Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 5500.00,
        images: {
            "REFURBISHED - HP ELITEDESK 800 G4 MINI PC - I5 8TH GEN - 8GB DDR4 - 256GB NVME - HP - LE2202 - LCD - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/6666.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g3minipcrefurbished1-e2cf4c.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g3minipcrefurbished1.webp",
            "https://localtechza.co.za/images/Mini%20PCs/hpelitedesk800g3minipcrefurbished2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/55566.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "draft"
    },

    
    
    
    
    // =====================
    // Monitors
    // =====================
    {
        id: 86,
        handle: "dell-se2426h-24inch-fhd-led-144hz-computer-monitor-new",
        title: "DELL SE2426H - 24INCH - FHD - LED - 144HZ - COMPUTER MONITOR - NEW",
        description: "Elevate your setup with the Dell SE2426H 24-inch monitor. Featuring Full HD resolution and a smooth 144Hz refresh rate, this LED display delivers crisp visuals and fluid motion for work or play. Its slim bezel and anti-glare screen make it a great addition to any home office or everyday computing space.\n\nCONDITION/GRADE: NEW\n\nSPECIFICATIONS:\nBRAND:\nDELL\n\nMODEL:\nSE2426H\n\nDISPLAY SIZE:\n24-inch\n\nRESOLUTION:\nFull HD (1920 × 1080)\n\nPANEL TYPE:\nIPS LED\n\nREFRESH RATE:\n144Hz\n\nRESPONSE TIME:\n1ms MPRT\n\nASPECT RATIO:\n16:9\n\nBRIGHTNESS:\n300 cd/m²\n\nCONTRAST RATIO:\n1000:1\n\nVIEWING ANGLES:\n178° horizontal / 178° vertical\n\nCOLOUR SUPPORT:\n16.7 million colours\n\nADAPTIVE SYNC:\nAMD FreeSync\n\nSCREEN SURFACE:\nAnti-glare\n\nCONNECTIVITY:\n2 × HDMI 1.4\n\nVESA MOUNTING:\n100 × 100 mm\n\nSTAND ADJUSTMENTS:\nTilt (-5° to +21°)\n\nCOLOUR:\nBlack\n\nBOX CONTENTS:\nWhat's in the box?\nDell SE2426H\nPower cable\nHDMI Cable\n\nWARRANTY:\n12 Months",
        price: 2950.00,
        images: {
            "DELL SE2426H - 24INCH - FHD - LED - 144HZ - COMPUTER MONITOR - NEW": "https://localtechza.co.za/images/Monitors/dellse2426h11.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Monitors/dell24-inchmonitorproductshot6.webp",
            "https://localtechza.co.za/images/Monitors/dellse2426h24.webp",
            "https://localtechza.co.za/images/Monitors/dellse2h33.webp",
            "https://localtechza.co.za/images/Monitors/dellse2426h42.webp"
        ],
        options: [],
        category: "Monitors",
        status: "out"
    },

    {
        id: 85,
        handle: "dell-se2726h-27inch-fhd-led-144hz-computer-monitor-new",
        title: "DELL SE2726H - 27INCH - FHD - LED - 144HZ - COMPUTER MONITOR - NEW",
        description: "The Dell SE2726H is a 27-inch Full HD monitor designed for home, office and entertainment use. Featuring IPS panel technology, a smooth 144Hz refresh rate and AMD FreeSync, it delivers sharp visuals, vibrant colours and fluid on-screen performance.\n\nREFURBISHED GRADE: NEW\n\nSPECIFICATIONS:\n\nBRAND:\nDell\n\nMODEL:\nSE2726H\n\nSIZE:\n27 inch\n\nRESOLUTION:\n1920 x 1080 pixels\n\nREFRESH RATE:\n144Hz\n\nPANEL TYPE:\nIPS\n\nBACKLIGHT:\nLED\n\nBRIGHTNESS:\n300 cd/m2\n\nCONTRAST RATIO:\n1000:1\n\nAMD FREESYNC:\nYes\n\nVIEWING ANGLE:\n178° horizontal / 178° vertical\n\nVESA MOUNTING:\n100 x 100 mm\n\nSTAND ADJUSTMENTS:\nTilt\n\nTILT:\n-5° / +21°\n\nPRODUCT COLOUR:\nBlack\n\nWEIGHT:\n4.46 kg\n\nPORTS AND SLOTS:\nSecurity lock slot\nPower connector\n2x HDMI\n\nBOX CONTENTS:\n\nWhat's in the box?\nDell SE2726H\nPower cable\nHDMI Cable\n\nWARRANTY:\n12 Months",
        price: 3450.00,
        images: {
            "DELL SE2726H - 27INCH - FHD - LED - 144HZ - COMPUTER MONITOR - NEW": "https://localtechza.co.za/images/Monitors/dellse2426h1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Monitors/dellse2726hnew.webp",
            "https://localtechza.co.za/images/Monitors/dellse2426h2.webp",
            "https://localtechza.co.za/images/Monitors/dellse2h3.webp",
            "https://localtechza.co.za/images/Monitors/dellse2426h4.webp"
        ],
        options: [],
        category: "Monitors"
    },

    {
        id: 7,
        handle: "dell-p2724deb-27inch-wqhd-led-video-conferencing-computer-monitor-demo",
        title: "DELL P2724DEB - 27INCH - WQHD LED - VIDEO CONFERENCING - COMPUTER MONITOR - DEMO",
        description: "The Dell P2724DEB is a feature-packed 27-inch WQHD LED monitor designed for modern workspaces and video conferencing. With a built-in 2K webcam and premium audio, it delivers crystal-clear images and immersive sound for all your online meetings. This refurbished desktop monitor offers excellent connectivity and a sleek design, making it a smart choice for anyone seeking productivity and collaboration in one package.\n\nCONDITION/GRADE: REFURBISHED GRADE: DEMO no box\n\nSPECIFICATIONS:\nBRAND: Dell\nMODEL: P2724DEB\nFORM FACTOR: 27inch\nSCREEN SIZE: 27\"\nSCREEN MODE: WQHD\nSCREEN RESOLUTION: 2560 x 1440\nASPECT RATIO: 16:9\nPANEL TECHNOLOGY: In-plane Switching (IPS) Technology\nCONNECTIVITY: 1x HDMI (HDCP 1.4)\nCONNECTIVITY: 1x DP 1.4 (HDCP 1.4)\nCONNECTIVITY: 1x DP-out with MST\nCONNECTIVITY: 1x RJ45\nCONNECTIVITY: 1x 3.5mm combo headphone with microphone jack\nCONNECTIVITY: 1x USB 3.2 Gen1 Type-C (Alt mode with DP 1.4 upstream, up to 90W power delivery)\nCONNECTIVITY: 1x USB 3.2 Gen1 Type-B upstream\nCONNECTIVITY: 2x USB 3.2 Gen1 Type-A downstream\nCONNECTIVITY: 1x USB 3.2 Gen1 Type-C downstream with up to 15W power delivery\nCONNECTIVITY: 1x USB 3.2 Gen1 Type-A downstream with BC1.2 (2A max)\n\nBOX CONTENTS:\nWhat's in the box?\nDell P2724DEB Monitor\nPower Cable\n1 x HDMI Cable\n1 x Upstream Cable\n\nWARRANTY:\n12 Months",
        price: 4600.00,
        images: {
            "DELL P2724DEB - 27INCH - WQHD LED - VIDEO CONFERENCING - COMPUTER MONITOR - DEMO": "https://localtechza.co.za/images/Monitors/dellp2724deb-3.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Monitors/dellp2724deb5.webp",
            "https://localtechza.co.za/images/Monitors/dellp2724deb1.webp",
            "https://localtechza.co.za/images/Monitors/dellp2724deb3.webp",
            "https://localtechza.co.za/images/Monitors/dellp2724deb4.webp",
            "https://localtechza.co.za/images/Monitors/dellp2724deb2.webp"
        ],
        options: [],
        category: "Monitors"
    },

    {
        id: 6,
        handle: "dell-p2425h-24inch-fhd-led-100hz-computer-monitor-new",
        title: "DELL P2425H - 24INCH - FHD - LED - 100HZ - COMPUTER MONITOR - NEW",
        description: "The Dell P2425H is a professional 24-inch Full HD monitor that brings crisp, vibrant visuals to any modern workspace. With a smooth 100Hz refresh rate and an IPS panel, it delivers fluid on-screen movement and wide viewing angles, making it ideal for productivity tasks and business environments. This sleek LED-backlit display features a three-sided narrow bezel and versatile connectivity, perfect for enhancing your home office or workstation setup.\n\nCONDITION/GRADE: REFURBISHED GRADE: NEW\n\nSPECIFICATIONS:\nBRAND:\nDELL\n\nMODEL:\nP2425H\n\nDISPLAY SIZE:\n24INCH\n\nRESOLUTION:\nFHD\n\nREFRESH RATE:\n100HZ\n\nPANEL TYPE:\nIPS\n\nBRIGHTNESS:\n250 cd/m2 (typical)\n\nCONTRAST RATIO:\n1,500: 1 (typical)\n\nRESPONSE TIME:\n5ms grey-to-grey (Fast mode) ; 8ms grey-to-grey (Normal mode)\n\nASPECT RATIO:\n16:9\n\nVIEWING ANGLE, HORIZONTAL:\n178°\n\nVIEWING ANGLE, VERTICAL:\n178°\n\nVESA MOUNTING:\n100 mm x 100mm\n\nHEIGHT ADJUSTMENT:\nUp to 150 mm\n\nTILT:\n-5°/+21°\n\nSWIVEL:\n-45°/+45°\n\nPIVOT:\n-90°/+90°\n\nPRODUCT COLOUR:\nBlack and Silver\n\nWEIGHT (PANEL ONLY - FOR VESA MOUNT):\n3.12 kg\n\nUSB POWER DELIVERY:\nYes, up to 15W via USB-C downstream port\n\nCONNECTIVITY\n1x HDMI 1.4 (HDCP 1.4) (Supports up to FHD 1920 x 1080p 100Hz TMDS as per specified in HDMI 1.4)\n1x DP 1.2 (HDCP 1.4)\n1x VGA\n1x USB 3.2 Gen1 Type-B upstream\n3x USB 3.2 Gen1 Type-A downstream\n1x USB 3.2 Gen1 Type-C downstream with up to 15W PD (data only)\n\nBOX CONTENTS\nWhat's in the box?\nDell P2425H\nPower cable\nHDMI Cable\n\nWARRANTY:\n12 Months",
        price: 3300.00,
        images: {
            "DELL P2425H - 24INCH - FHD - LED - 100HZ - COMPUTER MONITOR - NEW": "https://localtechza.co.za/images/Monitors/dellp2425h1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Monitors/dellp2425h33.webp",
            "https://localtechza.co.za/images/Monitors/dellp2425hee.webp",
            "https://localtechza.co.za/images/Monitors/dell.webp",
            "https://localtechza.co.za/images/Monitors/dellp2425h3.webp"
        ],
        options: [],
        category: "Monitors"
    },

    {
        id: 5,
        handle: "refurbished-dell-se2416h-24inch-hd-computer-monitor",
        title: "REFURBISHED - DELL SE2416H - 24INCH - HD - COMPUTER MONITOR",
        description: "The Dell SE2416H, a reliable 24-inch Full HD monitor perfect for home offices and everyday computing. This refurbished unit features an IPS panel that delivers vibrant colours and wide viewing angles, making it ideal for productivity tasks and multimedia enjoyment.\n\nCONDITION/GRADE:\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDELL\n\nMODEL:\nSE2416H\n\nSCREEN SIZE:\n24\"\n\nPANEL TYPE:\nIn-Plane Switching (IPS)\n\nRESOLUTION:\n1920 x 1080\n\nCONTRAST RATIO:\n1000:1\n\nBRIGHTNESS:\n250 cd/m²\n\nRESPONSE TIME:\n6 ms\n\nCOLOR SUPPORT:\n16.7 Million Colors\n\nHDMI CONNECTORS:\n1\n\nVGA CONNECTORS:\n1\n\nBOX CONTENTS:\nWhat's in the box?\nDell SE2416H\nPower Cable\nHDMI Cable\n\nWARRANTY:\n12 Months",
        price: 2600.00,
        images: {
            "REFURBISHED - DELL SE2416H - 24INCH - HD - COMPUTER MONITOR": "https://localtechza.co.za/images/Monitors/dellse2216htmonitor-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Monitors/dellse2216htmonitor.webp",
            "https://localtechza.co.za/images/Monitors/dellse2216htmonitor3.webp",
            "https://localtechza.co.za/images/Monitors/dellse2216htmonitor2.webp"
        ],
        options: [],
        category: "Monitors"
    },

    {
        id: 4,
        handle: "refurbished-dell-e2418hn-24inch-hd-computer-monitor",
        title: "REFURBISHED - DELL E2418HN - 24INCH - HD - COMPUTER MONITOR",
        description: "The Dell E2418HN is a reliable 24-inch monitor designed for everyday office work, business applications, and home use. Its Full HD 1920 x 1080 resolution and IPS display deliver clear images, consistent colours, and wide viewing angles, making it a great choice for office workstations and general productivity.\n\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDELL\n\nMODEL:\nE2418HN\n\nSCREEN SIZE:\n24\"\n\nRESOLUTION:\n1920 x 1080\n\nCONTRAST RATIO:\n1000: 1\n\nBRIGHTNESS:\n250 cd/m²\n\nCOLOR SUPPORT:\n16.7 Million Colors\n\nVGA CONNECTOR:\n1\n\nHDMI CONNECTOR:\n1\n\n\nBOX CONTENTS:\nWhat's in the box?\nDell Monitor E2418HN\nPower cable\nHDMI Cable\n\nWARRANTY:\n12 Months",
        price: 2500.00,
        images: {
            "REFURBISHED - DELL E2418HN - 24INCH - HD - COMPUTER MONITOR": "https://localtechza.co.za/images/Monitors/delle2418hn2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Monitors/delle2418hn.webp",
            "https://localtechza.co.za/images/Monitors/delle2418hn1.webp"
        ],
        options: [],
        category: "Monitors"
    },

    {
        id: 3,
        handle: "refurbished-lg-23mp57hq-23inch-hd-computer-monitor",
        title: "REFURBISHED - LG 23MP57HQ - 23INCH - HD - COMPUTER MONITOR",
        description: "The LG 23MP57HQ 23\" Full HD IPS monitor, a reliable refurbished desktop PC display that delivers crisp visuals and vibrant colour. Its IPS panel ensures accurate colours and wide viewing angles, making it perfect for office productivity, web browsing, multimedia, and everyday computing. Enjoy a slim, modern design with Full HD 1920 × 1080 resolution for consistent, high-quality performance.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLG\n\nMODEL:\n23MP57HQ\n\nSCREEN SIZE:\n23\"\n\nCONTRAST RATIO:\n1000: 1\n\nBRIGHTNESS:\n200 cd/m²\n\nCOLOR SUPPORT:\n16.7 Million Colors\n\nVGA CONNECTOR:\n1\n\nHDMI CONNECTOR:\n1\n\n\nWhat's in the box?\nLG 23MP57HQ\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 1900.00,
        images: {
            "REFURBISHED - LG 23MP57HQ - 23INCH - HD - COMPUTER MONITOR": "https://localtechza.co.za/images/Monitors/81akg-tvz5l-ac-uf1000-1000-ql80-dpweblab.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Monitors/23mp55hq-23.webp",
            "https://localtechza.co.za/images/Monitors/hp23mp55hq1.webp"
        ],
        options: [],
        category: "Monitors",
        status: "draft"
    },

    {
        id: 2,
        handle: "refurbished-lg-22mp57hq-22inch-hd-computer-monitor",
        title: "REFURBISHED - LG 22MP57HQ - 22INCH - HD - COMPUTER MONITOR",
        description: "The LG 22MP57HQ 22-inch Full HD IPS monitor, perfect for anyone seeking crisp visuals and vibrant colour in a compact design. This refurbished desktop monitor delivers sharp imagery and wide viewing angles, making it ideal for office productivity, web browsing, and everyday computing tasks.\n\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nMAKE:\nLG\n\nMODEL:\n22MP57HQ\n\nSCREEN SIZE:\n22\"\n\nCONTRAST RATIO:\n1000: 1\n\nBRIGHTNESS:\n200 cd/m²\n\nCOLOR SUPPORT:\n16.7 Million Colors\n\nVGA CONNECTOR:\n1\n\nHDMI CONNECTOR:\n1\n\n\nWhat's in the box?\n\nLG 22MP57HQ\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 1750.00,
        images: {
            "REFURBISHED - LG 22MP57HQ - 22INCH - HD - COMPUTER MONITOR": "https://localtechza.co.za/images/Monitors/81akg-tvz5l-ac-uf1000-1000-ql80-dpweblab.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Monitors/23mp55hq-23.webp",
            "https://localtechza.co.za/images/Monitors/hp23mp55hq1.webp"
        ],
        options: [],
        category: "Monitors",
        status: "draft"
    },

    {
        id: 1,
        handle: "refurbished-samsung-s22f350fha-21-5inch-led-computer-monitor",
        title: "REFURBISHED - SAMSUNG S22F350FHA - 21.5INCH - LED - COMPUTER MONITOR",
        description: "Find a reliable display for your home or office setup with this refurbished Samsung monitor. This 21.5-inch LED panel delivers crisp Full HD visuals and connects easily to most computers, making it a practical choice for everyday computing tasks. \n\nCONDITION/GRADE: \nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS: \nBRAND: \nSAMSUNG\n\nMODEL: \nS22F350FHA\n\nPANEL SIZE: \n21.5\"\n\nPANEL TYPE: \nTN\n\nASPECT RATIO: \n16:9\n\nNATIVE RESOLUTION: \n1920 x 1080\n\nBRIGHTNESS: \n250 cd/m²\n\nRESPONSE TIME: \n5 ms\n\nCOLOUR SUPPORT: \n16.7 million colours\n\nINPUT CONNECTORS: \nVGA\nHDMI\n\nBLU TYPE: \nLED\n\nBOX CONTENTS: \nWhat's in the box?\nSamsung Monitor 21.5inch\nPower cable unit\nVGA Cable\n\nWARRANTY: \n12 Months",
        price: 1750.00,
        images: {
            "REFURBISHED - SAMSUNG S22F350FHA - 21.5INCH - LED - COMPUTER MONITOR": "https://localtechza.co.za/images/Monitors/samsung19inchmonitorrefurbished.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Monitors/samsung19inchmonitorrefurbished2.webp",
            "https://localtechza.co.za/images/Monitors/samsung19inchmonitorrefurbished1.webp"
        ],
        options: [],
        category: "Monitors",
        status: "draft"
    },

    
    
    
    // =====================
    // Gaming PCs
    // =====================
    
    
    // =====================
    // PC Accessories
    // =====================
    {
        id: 127,
        handle: "8in1-connection-hub",
        title: "8in1 Connection Hub",
        description: "This 8 in 1 multiport docking station is designed to meet all your connectivity needs. Featuring 5Gbps data transfer and support for SD and TF cards, it connects seamlessly with most devices.\n\n- 8 in 1 Multiport design\n- 5Gbps data transfer\n- SD/TF card can be used simultaneously\n- Compatible with most devices\n- Slim&Compact design\n- Product Type: 8 IN 1 Type-C Docking Station\n- Color: Silver\n- Material: Aluminum Alloy\n- Input Interface: Type-C/USB-A USB3.0x2 USB2.0x2 USB-C Datax1\n- Output Interface: SD Card Slotx1 TF Card Slotx1 3.5mm Audiox1\n- Cable Length: 135mm\n- Size: 138x29x10mm\n- Transmission Rate: 5Gbps",
        price: 250.99,
        images: {
            "8in1 Connection Hub": "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-55.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-56.webp",
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-57.webp",
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-58-1.webp",
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-58.webp",
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-59.webp",
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-60.webp",
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-61.webp",
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-63.webp",
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-64.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 100,
        handle: "volume-adjusting-wired-keyboard",
        title: "Volume Adjusting Wired Keyboard",
        description: "A reliable wired keyboard is a must-have for any desktop setup. This rainbow backlit model with ergonomic design and multimedia knobs offers great value for both gaming and office use.",
        price: 380.99,
        images: {
            "Volume Adjusting Wired Keyboard": "https://localtechza.co.za/images/PC%20Accessories/screenshot2025-06-24154919.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/5c31a5a65dc80bb800bdf235b47b712e.webp",
            "https://localtechza.co.za/images/PC%20Accessories/image-2file-682278-1656685683.webp",
            "https://localtechza.co.za/images/PC%20Accessories/screenshot2025-06-24142823.webp"
        ],
        options: [],
        category: "PC Accessories",
        status: "draft"
    },

    {
        id: 99,
        handle: "professional-gamer-gaming-keyboard",
        title: "Professional Gamer Gaming Keyboard",
        description: "Enhance your gaming setup with this Professional Gamer keyboard, designed for precision and comfort during intense sessions. This wired ergonomic keyboard features 68 keys and rainbow backlit lighting, making it a versatile choice for both gaming and everyday use.\n\n- Brand: Professional Gamer KEYBOARD TYPE: Wired INTERFACE: USB KEYBOARD STANDARD: 68 keys MECHANICAL: No WRIST SUPPORT: No PROGRAMMABLE: No WATERPROOF: No PRIVATE MOLD: No KEYBOARD BACKLIT: Rainbow Light MULTIMEDIA FUNCTION KEYS: Yes SUPPORTS HUMAN ENGINEERING: Yes",
        price: 380.99,
        images: {
            "Professional Gamer Gaming Keyboard": "https://localtechza.co.za/images/PC%20Accessories/h4cda9b095ae54afaa0fc2660ef7dc25.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/h51f6dd73944c4f93988e76adf5c199d.webp",
            "https://localtechza.co.za/images/PC%20Accessories/hfaba5b5820ca4ffe953ace3f827b14d.webp",
            "https://localtechza.co.za/images/PC%20Accessories/h0d670dfd0a044ceba8d766e0703daa3.webp",
            "https://localtechza.co.za/images/PC%20Accessories/h2a0d06f40d4440aabe70e0e92cbe6b2.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 98,
        handle: "retroforge-wired-keyboard-and-mouse-combo",
        title: "RetroForge Wired Keyboard And Mouse Combo",
        description: "Upgrade your setup with the RetroForge Wired Keyboard And Mouse Combo, a stylish and reliable addition to any desk. This wired combo combines retro charm with modern performance, perfect for gamers and office workers alike who want a comfortable, responsive typing experience.\n\n- Model: Wired Keyboard And Mouse Combo\n- Type: Keyboard and mouse combo\n- Connection: Wired\n- Keyboard Layout: Standard\n- Keycap Material: Plastic\n- Mouse Dpi: 800\n- Colour: Cream, gray, orange\n- Other Features: Retro design",
        price: 399.99,
        images: {
            "RetroForge Wired Keyboard And Mouse Combo": "https://localtechza.co.za/images/PC%20Accessories/41xw8klxqwl-ac.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/retro-orange-accent-keyboard-and-mouse-1.webp",
            "https://localtechza.co.za/images/PC%20Accessories/41y0-hjp7el-ac.webp",
            "https://localtechza.co.za/images/PC%20Accessories/41r0v-djngl-ac.webp",
            "https://localtechza.co.za/images/PC%20Accessories/41pnnvfzx3l-ac.webp",
            "https://localtechza.co.za/images/PC%20Accessories/41nyq8hhdrl-ac.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 97,
        handle: "tech-essentials-combo",
        title: "Tech Essentials Combo",
        description: "Work smarter with the perfect desktop trio.\n\nUpgrade your workspace with this all‑in‑one bundle designed for productivity and style.\n\nPerfect for students, professionals, or anyone building a clean and efficient setup.\n\nNo more cable chaos — just seamless performance at your fingertips.",
        price: 250.99,
        images: {
            "Tech Essentials Combo": "https://localtechza.co.za/images/PC%20Accessories/magejul22-2026-07-29-20pm.webp"
        },
        allImages: [],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 96,
        handle: "usb-keyboard-mouse-combo-set-with-rgb-lighting",
        title: "USB Keyboard Mouse Combo Set with RGB Lighting",
        description: "A USB keyboard mouse combo set is the perfect solution for anyone looking to upgrade their home or office setup without breaking the bank. These plug-and-play peripherals offer reliable performance for everyday tasks, from word processing to casual browsing, and the built-in LED RGB lighting adds a modern, stylish touch to any desk.\n\nUSB Keyboard Mouse Combo Set with RGB Lighting\n\nCONNECTIVITY:\n\nUSB / USB-C compatible\n\n- Built-in LED/RGB lighting effects\n\nBrand new, quality-checked and ready to use",
        price: 399.99,
        images: {
            "USB Keyboard Mouse Combo Set with RGB Lighting": "https://localtechza.co.za/images/PC%20Accessories/15-kos-37007-2-800x.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37007-3-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37007-5-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37007-4-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37007-1-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37007-800x.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 95,
        handle: "keyboard-mouse-combo-gaming-set",
        title: "Keyboard Mouse Combo Gaming Set",
        description: "Enhance your gaming setup with a matching keyboard and mouse combo designed for both performance and everyday desktop use. This quality-checked set provides a consistent feel and reliable response, perfect for hours of gameplay or work. Whether you are building a new rig or upgrading your current station, this combo delivers the responsiveness and comfort you need.\n\nBrand new\n\n- Matched keyboard and mouse pairing for a consistent feel\n- Ready to use out of the box\n- The combo is designed for seamless integration with your gaming or work setup, ensuring reliable performance for all your computing needs.",
        price: 299.99,
        images: {
            "Keyboard Mouse Combo Gaming Set": "https://localtechza.co.za/images/PC%20Accessories/neon-kouvolen-gaming-setup.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37020-800x.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 94,
        handle: "kouvolsen-usb-wired-keyboard-kos-37006",
        title: "Kouvolsen USB Wired Keyboard KOS-37006",
        description: "Elevate your typing experience with the Kouvolsen USB Wired Keyboard KOS-37006, designed for everyday practicality and reliable performance. This USB wired keyboard offers universal connectivity perfect for home or office setups, delivering consistent performance you can depend on.\n\nSPECS:\n\nBRAND:\nKouvolsen\n\nMODEL:\nKOS-37006\n\nCONNECTIVITY:\nUSB",
        price: 199.99,
        images: {
            "Kouvolsen USB Wired Keyboard KOS-37006": "https://localtechza.co.za/images/PC%20Accessories/designer-21.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/12-kos-37006-3-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/12-kos-37006-2-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/12-kos-37006-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/12-kos-37006-1-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/12-kos-37006-4-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/12-kos-37006-5-800x.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 93,
        handle: "usb-illuminated-wired-mouse",
        title: "USB Illuminated Wired Mouse",
        description: "A plug-and-play USB wired mouse that adds a soft ambient glow to your desktop setup without sacrificing everyday reliability. Built around an optical sensor for smooth, accurate tracking on most desk surfaces, it's a straightforward upgrade for anyone replacing a worn-out mouse or setting up a new workstation.\n\nOptical sensor for smooth, accurate cursor tracking\nErgonomic shape for comfortable everyday use\nPlug-and-play USB connection — no drivers or pairing required\nIlluminated design adds ambient light to your setup\nCompatible with Windows and most standard USB ports\nA simple, dependable mouse for office, home, or study use.",
        price: 150.99,
        images: {
            "USB Illuminated Wired Mouse": "https://localtechza.co.za/images/PC%20Accessories/15-kos-37016-2-1600x.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37016-5-1600x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37016-1600x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37016-4-1600x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37016-3-1600x.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 92,
        handle: "usb-metal-gaming-keyboard-k16-usb-gaming-keyboard",
        title: "USB Metal Gaming Keyboard K16 USB Gaming Keyboard",
        description: "Elevate your gaming setup with the K16 USB Gaming Keyboard, a sleek and robust peripheral designed for gamers who demand both performance and style. This keyboard combines functionality with a striking aesthetic, ensuring you dominate your sessions while enjoying comfort and precision.\n\nSPEAKS:\nUSB\n\n- Model: K16\n- Type: Keyboard\n- Connection: USB\n- Features: Metal Stable Surface Cover Suspension Keycaps Magnet Hand Support Vibrant Rainbow Backlight\n\nThe K16 USB Gaming Keyboard is a premium addition to any gaming setup. Its durable metal construction and innovative suspension keycaps ensure reliability and a responsive typing experience. The integrated magnet hand support provides ergonomic comfort during extended sessions, while the vibrant rainbow backlight allows for extensive personalisation. Upgrade your gear with this stylish and high-performing keyboard.",
        price: 420.99,
        images: {
            "USB Metal Gaming Keyboard K16 USB Gaming Keyboard": "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-24.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-21.webp",
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-22.webp",
            "https://localtechza.co.za/images/PC%20Accessories/s-zoom-file-23.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 91,
        handle: "wireless-usb-mouse-with-scroll-roller",
        title: "Wireless USB Mouse with Scroll Roller",
        description: "A reliable wireless mouse designed for everyday practicality and dependable performance. The wireless design offers cable-free convenience, while USB and USB-C compatibility ensures universal connectivity for most setups.\n\n- Scroll Wheel: Scroll Roller\n- Connectivity: Wireless\n- Port: USB / USB-C compatible",
        price: 199.99,
        images: {
            "Wireless USB Mouse with Scroll Roller": "https://localtechza.co.za/images/PC%20Accessories/15-kos-37005-5-800x.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37005-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37005-1-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37005-2-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37005-3-800x.webp",
            "https://localtechza.co.za/images/PC%20Accessories/15-kos-37005-4-800x.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 90,
        handle: "usb-illuminated-wired-mouse-with-rgb-lighting",
        title: "USB Illuminated Wired Mouse with RGB Lighting",
        description: "A wired gaming mouse built for precision and speed, wrapped in a striking multi-zone RGB light show that brings your desk setup to life. The high-precision optical sensor tracks fast, accurate movement across a wide range of DPI settings, giving gamers the responsiveness needed for competitive play, while everyday users get a smooth, lag-free cursor for browsing and work.\n\n- Type: Mouse\n- Connectivity: Wired USB\n- Sensor: High-precision optical sensor\n- Dpi: Multiple settings\n- Lighting: Multi-zone RGB lighting with smooth colour cycling\n- Features: Ergonomic gaming grip designed for extended sessions Multiple programmable-feel buttons",
        price: 250.99,
        images: {
            "USB Illuminated Wired Mouse with RGB Lighting": "https://localtechza.co.za/images/PC%20Accessories/screenshot2026-08-30090506.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/screenshot2026-08-30090513.webp",
            "https://localtechza.co.za/images/PC%20Accessories/screenshot2026-08-30090521.webp",
            "https://localtechza.co.za/images/PC%20Accessories/screenshot2026-08-30090530.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 89,
        handle: "rgb-rechargeable-wireless-mouse",
        title: "RGB Rechargeable Wireless Mouse",
        description: "The RGB Rechargeable Wireless Mouse, a versatile addition to any desktop setup. This sleek device features dual connectivity via Bluetooth and a 2.4GHz USB receiver, ensuring reliable performance across multiple devices. The built‑in rechargeable battery eliminates the need for disposable batteries, making it an eco‑friendly choice for everyday use.\n\nSPECFICATIONS:\nBRAND:\nWireless\n\nMODEL:\nRGB Rechargeable Wireless Mouse\n\nCONNECTIVITY:\nBluetooth\n2.4GHz USB receiver\n\nBATTERY:\nRechargeable\n\nLED LIGHTING:\nStylish LED lighting\n\nERGONOMIC DESIGN:\nErgonomic design for comfortable long‑term use\n\nCOMPACT AND PORTABLE:\nCompact and portable — perfect for home, office, or travel\n\n- Dual connectivity via Bluetooth and 2.4GHz receiver\n- Rechargeable battery for eco‑friendly convenience\n- LED lighting for a sleek, modern look\n- Ergonomic design for comfortable long‑term use\n- Compact and portable — perfect for home, office, or travel",
        price: 150.99,
        images: {
            "RGB Rechargeable Wireless Mouse": "https://localtechza.co.za/images/PC%20Accessories/5.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/1.webp",
            "https://localtechza.co.za/images/PC%20Accessories/4.webp",
            "https://localtechza.co.za/images/PC%20Accessories/3.webp"
        ],
        options: [],
        category: "PC Accessories",
        status: "out"
    },

    {
        id: 88,
        handle: "large-professional-keyboard-shortcut-reference-mouse-pad",
        title: "Large Professional Keyboard Shortcut Reference Mouse Pad",
        description: "Add a splash of productivity to your desk with this large keyboard shortcut reference mouse pad, designed for professionals, students, and creatives alike. Featuring high‑definition printing of essential shortcuts for Microsoft Office, Excel, Word, Adobe Photoshop, and AutoCAD, it serves as a quick‑access guide while you work.\n\n- Size: Large\n- Surface: Microfiber\n- Base: Non‑slip rubber\n- Edges: Stitched\n- Features: Comprehensive shortcut reference – includes Office, Photoshop, and CAD commands for instant access. Large ergonomic design – fits keyboard and mouse comfortably. Smooth tracking surface – enhances precision for all mouse types. Durable stitched edges – prevents wear and curling. Non‑slip rubber base – keeps the pad securely in place.\n\nWhat's in the box?\nMouse pad",
        price: 150.99,
        images: {
            "Large Professional Keyboard Shortcut Reference Mouse Pad": "https://localtechza.co.za/images/PC%20Accessories/large-professional-keyboard-shortcut-reference-mouse-pad-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/large-professional-keyboard-shortcut-reference-mouse-pad-2.webp",
            "https://localtechza.co.za/images/PC%20Accessories/large-professional-keyboard-shortcut-reference-mouse-pad-3.webp",
            "https://localtechza.co.za/images/PC%20Accessories/large-professional-keyboard-shortcut-reference-mouse-pad-4.webp",
            "https://localtechza.co.za/images/PC%20Accessories/large-professional-keyboard-shortcut-reference-mouse-pad-5.webp",
            "https://localtechza.co.za/images/PC%20Accessories/large-professional-keyboard-shortcut-reference-mouse-pad-6.webp",
            "https://localtechza.co.za/images/PC%20Accessories/large-professional-keyboard-shortcut-reference-mouse-pad-7.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    {
        id: 87,
        handle: "wifi-repeater-range-extender",
        title: "WiFi Repeater Range Extender",
        description: "A strong WiFi signal is essential for staying productive and entertained at home or in the office. This WiFi Repeater Range Extender is designed to eliminate dead zones and boost your existing wireless coverage, giving you faster speeds and more reliable connectivity throughout your space. Whether you are browsing, streaming or working from another room, this device ensures a stronger, more stable connection without the need for complex installations or extra cables.\n\n- Protocol: 802.11b/g/n\n- Transmission Speed: 300Mbps\n- Antenna: 2dBi ceramic chip antennas\n- Interference Avoidance: Channel selection technology\n- Compatibility: Broad device support\n- Features: Easy setup\n\nNoticeable improvement in network coverage\n\nStable connections in previously unreachable areas\n\nExtended network over a wider area\n\nImproved wireless access throughout home, study, or office",
        price: 399.00,
        images: {
            "WiFi Repeater Range Extender": "https://localtechza.co.za/images/PC%20Accessories/wifi-repeater-range-extender-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/wifi-repeater-range-extender-2.webp",
            "https://localtechza.co.za/images/PC%20Accessories/wifi-repeater-range-extender-3.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    
    
    
    
    {
        id: 77,
        handle: "refurbished-lenovo-thinkpad-hybrid-135w-usb-c-lenovo-accessories",
        title: "REFURBISHED - LENOVO THINKPAD HYBRID - 135W - USB-C - LENOVO - ACCESSORIES",
        description: "Upgrade your laptop setup with this refurbished Lenovo ThinkPad Hybrid USB-C docking station. Designed for productivity, it delivers power, dual display support, and expanded connectivity for USB-C and USB-A laptops including Dell, HP, and Apple devices. Perfect for mixed OS environments running Windows 10, Windows 11, macOS, Ubuntu, or ChromeOS, this docking station transforms your workspace with reliable performance.\n\nCONDITION/GRADE: REFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkPad Hybrid USB-C DUD9011D1\n\nDOCKING STATION PORTS:\n2 x HDMI 2.0 (to 4K @ 60Hz)\n2 x DisplayPort 1.2 (to 4K @ 60 Hz)\n3 x USB-A 3.2 Gen 2\n2 x USB-A 2.0\n1 x USB-C (10 Gbps, 5V / 3A)\n1 x USB-C upstream\n1 x Gigabit Ethernet (LAN Port)\n1 x Combo Audio Port 3.5mm\n\nBOX CONTENTS:\nWhat's in the box?\n1 x Lenovo ThinkPad Hybrid USB-C DUD9011D1\n1 x Lenovo 135 Watt Charger & Power Cable\n1 x Type-C Cable\n\nWARRANTY:\n12 Months",
        price: 1850.00,
        images: {
            "REFURBISHED - LENOVO THINKPAD HYBRID - 135W - USB-C - LENOVO - ACCESSORIES": "https://localtechza.co.za/images/PC%20Accessories/lenovothinkpadhybridusb-cdud9011d11.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/lenovothinkpadhybridusb-cdud9011d1.webp",
            "https://localtechza.co.za/images/PC%20Accessories/lenovothinkpadhybridusb-cdud9011d12.webp"
        ],
        options: [],
        category: "PC Accessories"
    },

    
    {
        id: 75,
        handle: "refurbished-dell-wd19s-180w-thunderbolt-docking-station-usb-c-dell-accessories",
        title: "REFURBISHED - DELL WD19S - 180W - THUNDERBOLT DOCKING STATION - USB-C - DELL - ACCESSORIES",
        description: "Upgrade your laptop setup with this powerful docking station. Perfect for expanding your workspace with multiple displays and peripherals, the DELL WD19S delivers reliable performance and versatile connectivity for both home and office use. Whether you're connecting external monitors or adding USB devices, this refurbished docking station offers excellent value and functionality.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nBRAND:\nDell\n\nMODEL:\nWD19S\n\nINTERFACES:\n2 x Display Ports\n1 x HDMI\n1 x USB-C 3.2 Gen 2/Display Port\n1 x USB-C 3.2 Gen\n1 x Network Gigabit Ethernet - LAN Port\n3 x USB 3.\n\nVIDEO RESOLUTION:\nUp to 4K - 60 Hz (Dual Displays)\nUp to QHD - 60 Hz (Three Displays)\n2560 x 1440 - 60 Hz\n\nWhat's in the box?\nDell WD19s Docking Station\nDell 180 Watt Charger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 1850.00,
        images: {
            "REFURBISHED - DELL WD19S - 180W - THUNDERBOLT DOCKING STATION - USB-C - DELL - ACCESSORIES": "https://localtechza.co.za/images/PC%20Accessories/5e32f53632.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/f390a91f96a5e50b1a13f236362820567424806d-1.webp",
            "https://localtechza.co.za/images/PC%20Accessories/refurbished-dell-wd19s.webp"
        ],
        options: [],
        category: "PC Accessories",
        status: "out"
    },

    {
        id: 74,
        handle: "refurbished-5-x-dell-wd19s-180w-thunderbolt-docking-station-usb-c-dell-accessories",
        title: "REFURBISHED - 5 X DELL WD19S - 180W - THUNDERBOLT DOCKING STATION - USB-C - DELL - ACCESSORIES",
        description: "The Dell WD19S 180W Thunderbolt Docking Station, a reliable solution for expanding your laptop's connectivity and display options. This refurbished docking station is perfect for users needing multiple monitor setups and enhanced peripheral support. With its robust 180W power delivery and extensive port selection, it's an ideal choice for home offices or professional workspaces looking to upgrade their setup efficiently.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\n\nMAKE:\nDell\n\nMODEL:\nWD19S\n\nINTERFACES:\n2 x Display Ports\n1 x HDMI\n1 x USB-C 3.2 Gen 2/Display Port\n1 x USB-C 3.2 Gen\n1 x Network Gigabit Ethernet - LAN Port\n3 x USB 3.\n\nVIDEO RESOLUTION:\nUp to 4K - 60 Hz (Dual Displays)\nUp to QHD - 60 Hz (Three Displays)\n2560 x 1440 - 60 Hz\n\nWhat's in the box?\n5 x Dell WD19s Docking Station\n5 x Dell 180 Watt Charger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 6000.00,
        images: {
            "REFURBISHED - 5 X DELL WD19S - 180W - THUNDERBOLT DOCKING STATION - USB-C - DELL - ACCESSORIES": "https://localtechza.co.za/images/PC%20Accessories/dell-wd19s-docking-station-2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/PC%20Accessories/5e32f53632.webp",
            "https://localtechza.co.za/images/PC%20Accessories/refurbished-dell-wd19s.webp",
            "https://localtechza.co.za/images/PC%20Accessories/f390a91f96a5e50b1a13f236362820567424806d-1.webp",
            "https://localtechza.co.za/images/PC%20Accessories/fa5afa7ace.webp",
            "https://localtechza.co.za/images/PC%20Accessories/20200302-195146-75232-1584125278-1280-1280-30604.webp"
        ],
        options: [],
        category: "PC Accessories",
        status: "draft"
    },

    
    
    // =====================
    // Other Tech
    // =====================
    
    
    // =====================
    // Vehicle Tech
    // =====================
    {
        id: 123,
        handle: "2in1-wireless-carplay-and-android-auto-adapter",
        title: "2in1 Wireless CarPlay And Android Auto Adapter",
        description: "Upgrade your daily commute with a 2in1 Wireless CarPlay And Android Auto Adapter that brings modern convenience to your vehicle. This sleek, pocket-sized adapter instantly converts your car’s wired Apple CarPlay and Android Auto system into a wireless experience, eliminating the hassle of cables. Perfect for drivers who want seamless smartphone integration, it supports Siri and Google Assistant voice commands, steering wheel controls, and touchscreen or knob operation for safe, hands-free use. Enjoy reliable auto-connect every drive without ever plugging in a cable.\n\n- Features: Instant conversion of wired CarPlay and Android Auto to wireless Premium metal edge casing for superior heat dissipation\n- Sleek Design: Pocket-sized form factor that integrates perfectly with car interiors\n- Supports Siri & Google Assistant voice commands Steering wheel buttons, touchscreen, and knob operation\n- Connectivity: USB-A/USB-C wired connection for initial pairing Auto-connects every drive after initial setup",
        price: 499.99,
        images: {
            "2in1 Wireless CarPlay And Android Auto Adapter": "https://localtechza.co.za/images/Vehicle-Tech%28A%29/s-zoom-file-4.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/s-zoom-file-1.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/s-zoom-file.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/4kprojectorwithscreenmirroringr1-1.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/abb5f44625c8d3954fd771f761c66202.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/colorifyai-5345866c16897cc9b9014f074070a469-6.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/s-zoom-file-2.webp"
        ],
        options: [],
        category: "Vehicle Tech"
    },

    {
        id: 121,
        handle: "ag-22-portable-digital-air-compressor",
        title: "Portable Digital Air-Compressor",
        description: "The Portable Digital Air Compressor is a compact and powerful solution designed for convenient inflation on the go. Perfect for car tires, bicycles, and sports equipment, this unit features a clear digital display and real‑time pressure readings for precise control.\n\nSPECIFICATIONS:\nBRAND:\nAG-22\n\nMODEL:\nPortable Digital Air-Compressor\n\nMAXIMUM PRESSURE:\n2.50 Bar\n\nDISPLAY:\nDigital display with real-time pressure readings\n\nCONTROL PANEL:\nIntuitive control panel with dedicated buttons for power, lighting, and pressure adjustment\n\nBUILD:\nDurable build with efficient motor for fast performance\n\nINCLUDED ACCESSORIES:\nHose and nozzle adapters for compatibility with multiple valve types\n\nPOWER SOURCE:\nElectric\n\nPORTABLE DESIGN:\nCompact design for convenience\n\nWhat's in the box?\nAir compressor unit\nHose\nNozzle adapters\nUser manual",
        price: 799.99,
        images: {
            "AG‑22 Portable Digital Air-Compressor": "https://localtechza.co.za/images/Vehicle-Tech%28A%29/screenshot2026-05-28111221.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/316d-m4gvyl-ac.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/21lrj6i-4ul-ac.webp",
        ],
        options: [],
        category: "Vehicle Tech"
    },

    {
        id: 118,
        handle: "electric-liquid-transfer-pump",
        title: "Electric Liquid Transfer Pump",
        description: "The Electric Liquid Transfer Pump, the essential tool for anyone needing to move fuel or other liquids quickly and safely. Whether you are refueling a vehicle, maintaining a lawn mower, or changing generator fluids, this portable pump streamlines your tasks and saves you valuable time. Designed for efficiency, it handles non-corrosive liquids with ease, making it ideal for home workshops and professional workshops alike. Say goodbye to messy siphoning and manual pouring, and enjoy a cleaner, faster, and more reliable transfer process every time.\n\n- Type: Liquid Transfer Pump\n- Capacity: 6-7 quarts per minute\n- Power Source: Two D batteries (not included)\n- Liquids Suitable For: Light oils Diesel Gasoline Water\n- Features: Long service life motor Low noise operation\n\nWhat's in the box?\nElectric Liquid Transfer Pump",
        price: 399.99,
        images: {
            "Electric Liquid Transfer Pump": "https://localtechza.co.za/images/Vehicle-Tech%28A%29/hhhhh.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/hhh.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/hhhhhh.webp"
        ],
        options: [],
        category: "Vehicle Tech"
    },

    {
        id: 117,
        handle: "digital-air-compressor-dc-12v",
        title: "Digital Air Compressor (DC 12V)",
        description: "A compact and portable air compressor designed to keep your vehicle tires properly inflated and ready for the road. Whether you are commuting to work or heading out on a weekend trip, maintaining correct tire pressure is essential for safety, fuel efficiency, and tyre longevity.\n\nThis digital air pump plugs directly into your car’s 12V power outlet, making it easy to use wherever you are. The built-in digital pressure gauge and automatic shut-off function take the guesswork out of inflation, ensuring your tyres are set to the exact recommended pressure every time. With a maximum pressure of 150 PSI and an airflow rate of 35L/min, it handles everything from car tyres to sports balls and inflatables with speed and reliability.\n\nThe unit features a bright digital display for easy monitoring, long-lasting LED lights for safe use in low-light conditions, and comes with multiple adaptors for cars, bikes, and balls. A 10ft power cord gives you plenty of reach around the vehicle, while the compact design means it stores neatly in your boot or glove compartment when not in use.\n\n- Built-in digital tire pressure gauge with automatic shut-off\n- Maximum pressure of 150 PSI and airflow rate of 35L/min\n- Long-lasting LED lights for night-time use\n- 10ft power cord with multiple adaptors for vehicles, sports gear, and inflatables\n\nKeep your tyres at the right pressure and enjoy a safer, more efficient drive. Order the Digital Air Compressor today and say goodbye to the hassle of underinflated wheels.",
        price: 599.99,
        images: {
            "Digital Air Compressor (DC 12V)": "https://localtechza.co.za/images/Vehicle-Tech%28A%29/618cp4g959l-ac-sl1500.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/61n8wqv-xes-ac-sl1500.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/71avhcfoe5s-ac-sl1500.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/61v7y3irays-ac-sl1500.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/81pcsf6ihks-ac-sl1500.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/71ai0wdatys-ac-sl1500.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/71h4rlelpes-ac-sl1500.webp"
        ],
        options: [],
        category: "Vehicle Tech"
    },

    {
        id: 116,
        handle: "car-dashboard-suction-cup-bracket-phone-holder",
        title: "Car Dashboard Suction Cup Bracket Phone Holder",
        description: "Looking for a reliable way to keep your phone within easy view while driving? This car dashboard suction cup bracket phone holder is designed to provide a secure and stable mount for your device. Made from durable materials, it offers strong absorption and a sturdy grip to keep your phone in place, whether you're navigating through city streets or cruising on the highway.\n\n- Model: Car Dashboard Suction Cup Bracket\n- Type: Dashboard mount\n- Features: Suction cup Strong absorption",
        price: 100.00,
        images: {
            "Car Dashboard Suction Cup Bracket Phone Holder": "https://localtechza.co.za/images/Vehicle-Tech%28A%29/fffff.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/8.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/7.webp"
        ],
        options: [],
        category: "Vehicle Tech"
    },

    {
        id: 115,
        handle: "automobile-power-supply",
        title: "Automobile Power Supply",
        description: "The Automobile Power Supply is an essential emergency device designed to keep you safe and powered on the road. Whether you are starting a petrol car up to 3.5L or a diesel up to 2.5L, this compact jump starter ensures you are never stranded due to a dead battery. With reliable performance and quick charging for smartphones and tablets, it is the perfect solution for daily commutes and long-haul travels alike.\n\n- Peak Current: 600A\n- Cycle Boot Life: exceeding 3000 times\n- Output Voltage: 5V-2A, 12V-2A, 16V-3.5A, 19V-3.5A\n- Emergency Tools: safety hammer and seat belt cutter\n- Safe Jump Start: designed for petrol cars up to 3.5L and diesel cars up to 2.5L\n\nWhat's in the box?\nAutomobile Power Supply",
        price: 999.99,
        images: {
            "Automobile Power Supply": "https://localtechza.co.za/images/Vehicle-Tech%28A%29/2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/1.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/3.webp",
            "https://localtechza.co.za/images/Vehicle-Tech%28A%29/6.webp"
        ],
        options: [],
        category: "Vehicle Tech"
    },

    {
        id: 101,
        handle: "10-in-1-jump-starter-with-air-compressor-power-bank-flashlight",
        title: "10-in-1 Jump Starter with Air Compressor, Power Bank & Flashlight",
        description: "A compact, all-in-one portable power device designed to get you back on the road fast. This 10-in-1 jump starter combines a powerful battery booster, a digital tyre air compressor, a USB power bank, and an LED flashlight in one rugged handheld unit — perfect for emergency roadside use with petrol and diesel vehicles.\n\n10-in-1 Jump Starter with Air Compressor\n\nPOWER CAPACITY:\n\n12V jump starter compatible with petrol and diesel vehicles\n\nAIR COMPRESSOR:\n\nBuilt-in air compressor with digital LED display showing PSI, BAR, KPA and Kg/cm² readings\n\nPRESET MODES:\n\nMultiple preset modes for car, motorcycle, bicycle and ball inflation\n\nPOWER BANK:\n\nDoubles as a power bank to charge phones and other USB devices\n\nFLASHLIGHT:\n\nIntegrated LED flashlight for emergency lighting\n\nCABLES AND CONNECTORS:\n\nHeavy-duty jumper cables with insulated clamps\n\nINCLUDED ACCESSORIES:\n\nIncludes USB charging cable and multiple air nozzle attachments (for bikes, balls, and valves)\n\n- Multiple protection features for safe operation (overcurrent, short-circuit, etc.)\n\nPORTABILITY:\n\nCompact, portable design ideal for storing in a vehicle glovebox or boot\n\nIDEAL USE:\n\nIdeal for drivers who want a reliable, multi-purpose emergency tool combining jump-starting, tyre inflation, charging, and lighting in a single device.\n\n10-in-1 Jump Starter with Air Compressor\n\nUSB charging cable\n\nMultiple air nozzle attachments (for bikes, balls, and valves)\n\n12 Months",
        price: 909.99,
        images: {
            "10-in-1 Jump Starter with Air Compressor, Power Bank & Flashlight": "https://localtechza.co.za/images/Vehicle-Tech%28A%29/image.webp"
        },
        allImages: [],
        options: [],
        category: "Vehicle Tech"
    },


    // =====================
    // DIY Security
    // =====================
    {
        id: 102,
        handle: "4k-4g-sim-card-dual-lens-solar-camera-v380-pro",
        title: "4K 4G SIM Card Dual Lens Solar Camera (V380 Pro)",
        description: "Looking for a reliable outdoor security camera that keeps your home or business protected? This 4K 4G SIM card dual lens solar camera offers crystal-clear 8MP resolution and colour night vision, ensuring you never miss a detail. With easy 4G connectivity and solar-powered standby, it’s a hassle-free choice for anyone wanting flexible, long-lasting surveillance.\n\n- Model: 4K 4G SIM Card Dual Lens Solar Camera\n- Resolution: 8MP\n- Color Night Vision: Supported\n- Two-Way Audio: Supported\n- Rotation: Head: 355° horizontal rotation, 90° vertical rotation\n- Battery Standby: Up to 365 days\n- Ip Rating: IP66 outdoor battery camera\n- Cloud Storage: Supported; requires in-app subscription and payment\n- Supports micro SD card up to 128GB (not built-in)\n- Supports sharing to up to 4 families\n- Input/Output: Built-in microphone and speaker\n- Operating Temperature: -20°C to 60°C (4°F to 140°F)\n- Apps: V380 Pro APP",
        price: 1499.99,
        images: {
            "4K 4G SIM Card Dual Lens Solar Camera (V380 Pro)": "https://localtechza.co.za/images/DIY-Security%28A%29/s44a95629ba7f4132b6b52ec2452cdf2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/DIY-Security%28A%29/s9f30aec3877947e2bcd08be50d478b9.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/s11d3ba07ffa24af5b0cefbb78f17b46.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/s97d14d07617e41d890f079ae5e589a9.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/s8987300d1dac46f7ad8d57d9c011edd.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/s9504814f627f4bb89259c617404b19e.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/sfd56b5448da949bfb68900867b3758a.webp"
        ],
        options: [],
        category: "Security Tech"
    },


    // =====================
    // Visual Tech
    // =====================
    {
        id: 134,
        handle: "led-app-controled-panel-display",
        title: "LED APP Controled Panel Display",
        description: "Add a splash of colour and creativity to your space with this versatile pixel art display. Perfect for home decor, office environments, or as a unique gift, this smart LED screen offers endless customisation options. Whether you are looking for a decorative piece or a functional alarm clock and score keeper, this display combines style and utility in a compact frame.\n\n- Screen Size: 7.8 inch\n- Resolution: 16 x 16 LED panel\n- Features: pixel art display alarm clock score keeper stopwatch planner/calendar\n- Connectivity: APP control\n- Software: DIY drawing board Galleria Music sync\n\nWhat's in the box?\nPixel art display frame\nPower cable\nUser manual",
        price: 799.99,
        images: {
            "LED APP Controled Panel Display": "https://localtechza.co.za/images/Visual-Tech%28A%29/3x9a0488-d45d39cc-9144-4a12-8159.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Visual-Tech%28A%29/1.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/17-9.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/61-jifg6t4l-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/61df-bv3mgl-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/61zzufg-3al-ac-sl1000.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/71fdzkvgsrl-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/81iay7nvi9l-ac-sx679.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/81zisgrk28l-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/618kqznrzvl-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/816pdsiekyl-ac-sl1500.webp"
        ],
        options: [],
        category: "Visual Tech"
    },

    {
        id: 119,
        handle: "led-display-sign",
        title: "LED Display Sign",
        description: "Our latest LED display sign, perfect for adding a dynamic touch to your vehicle or business. This flexible sign integrates seamlessly and offers vibrant GIF animations for eye-catching messages. With easy brightness and speed controls, you can customise text, patterns, and animations to suit any setting or occasion.\n\n- Connectivity: Wireless\n- Features: IP65 waterproof durability\n\nWhat's in the box?\nLED display board\n4.5m USB cable\nDouble-sided adhesive tape",
        price: 599.99,
        images: {
            "LED Display Sign": "https://localtechza.co.za/images/Visual-Tech%28A%29/71vg0sj8-ll-ac-sl1500.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Visual-Tech%28A%29/71dxh3sxqll-ac-sx522.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/71ukp-pat9l-ac-sx522.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/71knwwqysal-ac-sx522.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/71bbg2b6nkl-ac-sx522.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/71wxvk9jqxl-ac-sl1500.webp"
        ],
        options: [],
        category: "Visual Tech"
    },

    {
        id: 106,
        handle: "hd-outdoor-theater-projector",
        title: "HD Outdoor Theater Projector",
        description: "Watching movies on a projector can truly transform your home entertainment experience. The HD Outdoor Theater Projector brings the cinema to your living room or garden, offering a large, vibrant display that makes every scene feel bigger and more immersive.\n\n- Size: Screen size up to 200 inches\n- Resolution: Physical resolution: 800x480 Maximum resolution supported: 1920x1080\n- Contrast Ratio: 3000:1\n- Connectivity: WiFi, Miracast, DLAN\n- Interface: External TV sticks, USB drives, PS3, tablets, laptops, DVD players, set-top boxes, mobile phones\n- Eye Protection: LED diffuse reflection imaging reduces eye strain\n- Features: Built-in video app\n\nBOX CONTENTS:\nProjector",
        price: 1995.99,
        images: {
            "HD Outdoor Theater Projector": "https://localtechza.co.za/images/Visual-Tech%28A%29/71dhzr76rl-ac-sl1500.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Visual-Tech%28A%29/617rqe1nubl-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/51q9e2pxvl-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/51d0gvjejkl-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/51xhdgzblbl-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/71eqgmaagsl-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/71xdbqrr4el-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/710fppklsql-ac-sl1500.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/715hmjxowyl-ac-sl1500.webp"
        ],
        options: [],
        category: "Visual Tech"
    },

    {
        id: 103,
        handle: "4k-smart-projector",
        title: "4K Smart Projector",
        description: "Experience cinema-quality entertainment right in your living room with this sleek 4K Smart Projector. Perfect for movie nights or gaming sessions, it brings the theatre experience home with stunning clarity and smart features that make streaming your favourite content effortless.\n\nCONTRAST RATIO: 3001:1-4000:1\nBRIGHTNESS: 8000 Lumens\nPROJECTION TECHNOLOGY: LED\nLIGHT SOURCE: LED\nPROJECTED DIMENSION: 40-200 inches\nPROJECTION MODE: T4\nSYSTEM: ANDROID\nZOOM: x 1.35\nREMOTE CONTROLLER: Yes\nBUILT-IN SPEAKER: Yes\nBLUETOOTH-COMPATIBLE: Yes\nPORTABLE: Yes\nHOME THEATER PROJECTOR: Yes\nUSE: Cinema Projector\nCATEGORY: Projectors\nOPTICAL RESOLUTION: 1280x720dpi\nSCREEN SCALE: 4:3/16:9\nPROJECTION DISTANCE: 1.2-4m\nWEIGHT: 0.9\nANSI LUMENS: 200\nINPUT/OUTPUT: HDMI",
        price: 1599.99,
        images: {
            "4K Smart Projector": "https://localtechza.co.za/images/Visual-Tech%28A%29/1218763308-max.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Visual-Tech%28A%29/he05aeeed63634bcba26c23122fc38bf.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/1218763307-max.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/1218763485-max.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/1218763486-max.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/1218763487-max.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/h6d8288c6626e4d4a8b4f4747b4027f8.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/ha7733961c5ea47259fba0bed245bf59.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/screenshot2024-04-11142635.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/untitled-design-2025-08-20t105648-721.webp"
        ],
        options: [],
        category: "Visual Tech"
    },


    // =====================
    // Security Tech
    // =====================
    {
        id: 114,
        handle: "wifi-outdoor-security-camera-v380-pro-app",
        title: "WIFI Outdoor Security Camera (V380 Pro App)",
        description: "Worrying about the security of your home or business can be a constant source of stress. Without reliable surveillance, it’s difficult to keep an eye on your property, especially in hard-to-see areas, leaving you vulnerable to theft or damage. This uncertainty can affect your peace of mind and make it challenging to respond promptly to any suspicious activity.\n\nThe WIFI Outdoor Security Camera (V380 Pro App) is the perfect solution to these concerns, offering comprehensive surveillance and real-time monitoring to keep you connected wherever you are. With its advanced technology and weather-resistant design, this security camera ensures your property is always protected, rain or shine.\n\n360° pan-tilt rotation provides full horizontal coverage and 120° vertical movement, eliminating blind spots to watch every corner of your property remotely.\n\nHD 1080P resolution delivers crystal-clear images with realistic colors, so you can catch critical details with ease.\n\nIntelligent infrared night vision lets you monitor your surroundings clearly even in complete darkness.\n\nTwo-way voice intercom enables instant communication through your phone for quick responses to any situation.\n\nMobile phone remote real-time monitoring means you can keep an eye on multiple locations anywhere in the world using your smartphone, tablet, or computer.\n\nIP66 rated waterproof and dustproof design ensures durability and reliable performance regardless of weather conditions.\n\nSupport for both cloud storage and TF card provides double protection for your video recordings.\n\nCustomers have praised the camera’s easy setup and reliable multi-platform support, allowing them to keep their homes and businesses secure at all times. One user shared, “The 360-degree view and night vision give me confidence that I’m always in control, even when I’m away.”\n\nDon’t let security concerns disrupt your daily life or business operations. Upgrade your protection with the WIFI Outdoor Security Camera (V380 Pro App) today and enjoy peace of mind knowing your property is safeguarded by cutting-edge technology. Order now to take full control of your security with crystal-clear, all-weather surveillance.",
        price: 499.99,
        images: {
            "WIFI Outdoor Security Camera (V380 Pro App)": "https://localtechza.co.za/images/DIY-Security%28A%29/71dacwd0p3l-ac-sx569.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/DIY-Security%28A%29/6.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/3.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/2.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/5.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/7.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/1.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/4.webp"
        ],
        options: [],
        category: "Security Tech"
    },

    {
        id: 111,
        handle: "solar-wifi-2-0mp-bullet-camera",
        title: "Solar Wifi 2.0mp Bullet Camera",
        description: "The Solar Wifi 2.0mp Bullet Camera offers reliable surveillance for your property day and night. This modern security camera streams footage directly to your smartphone, giving you complete control and visibility no matter where you are. Designed for easy installation, it eliminates complicated wiring and local storage devices, making it ideal for homes and businesses seeking professional-grade protection.\n\nSPECIFICATIONS:\nBRAND:\nSolar Wifi\n\nMODEL:\n2.0mp Bullet Camera\n\nRESOLUTION:\n1080P\n\nCAMERA TYPE:\n2.0-megapixel\n\nNIGHT VISION:\nbuilt-in low-power infrared lamp\n\nPIR SENSOR:\nPIR human temperature sensor\n\nPOWER CONSUMPTION:\nUltra low power consumption with intelligent power-saving functions\n\nPOWER SOURCE:\nsolar powered\n\nCONSTRUCTION:\naluminum alloy die-casting shell\n\nWATERPROOF RATING:\nIP65\n\nMEMORY:\nsupport for up to 32GB TF card\n\nAUDIO:\nBuilt-in MIC for two-way audio communication\n\nCONNECTIVITY:\nWi-Fi streaming to smartphone\n\nAPP FUNCTIONS:\nremote wake-up and alarm push functions\n\n- automatic video coverage for seamless evidence storage\n\nKEY BENEFITS:\nUsers praise its reliable connection and smart alarm system\n\nEXPERIENCE:\nhassle-free security system that saves time and money\n\nWEATHER PROTECTION:\nprotection in all weather conditions",
        price: 1449.99,
        images: {
            "Solar Wifi 2.0mp Bullet Camera": "https://localtechza.co.za/images/DIY-Security%28A%29/bullet2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/DIY-Security%28A%29/bullet3.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/bullet4.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/bullet1.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/bullet5.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/bullet6.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/bullet7.webp"
        ],
        options: [],
        category: "Security Tech"
    },

    {
        id: 109,
        handle: "screw-in-wifi-smart-camera",
        title: "Screw In WIFI Smart Camera",
        description: "The Screw In WIFI Smart Camera, a versatile and reliable addition to any home or office security setup. This device offers comprehensive monitoring capabilities with its high-resolution imaging and wide field of view, ensuring you never miss a detail. Whether you are keeping an eye on your property or checking in on loved ones, this smart camera provides the peace of mind you deserve through advanced technology and user-friendly design.\n\nSPECIFICATIONS:\nBRAND:\nScrew In WIFI Smart Camera\n\nRESOLUTION:\nHD\n\nFIELD OF VIEW:\n360-degree horizontal and 90-degree vertical rotation\n\nAUDIO:\nBuilt-in microphone and speaker for two-way audio communication\n\nVISION:\nFull-color vision during the day and infrared vision at night\n\nVIEWING:\nMulti-user viewing across multiple platforms including iOS\n\nSTORAGE:\nTF card support and AP hotspot connectivity for offline viewing",
        price: 200.99,
        images: {
            "Screw In WIFI Smart Camera": "https://localtechza.co.za/images/DIY-Security%28A%29/cam2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/DIY-Security%28A%29/cam3.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/cam4.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/cam1.webp"
        ],
        options: [],
        category: "Security Tech",
        status: "draft"
    },

    {
        id: 108,
        handle: "outdoor-dual-lens-waterproof-wi-fi-camera",
        title: "Outdoor Dual Lens Waterproof Wi-Fi Camera",
        description: "Capturing your outdoor space has never been easier with the Outdoor Dual Lens Waterproof Wi-Fi Camera. This advanced surveillance solution is designed to eliminate blind spots and keep your property secure day and night. With its dual lens setup, you can monitor multiple angles simultaneously, ensuring comprehensive coverage for your home or business. The high-resolution imaging with 3 million pixels per lens delivers crystal-clear footage, making it simple to identify any activity remotely.\n\n- Dual lens setup with dual screens and dual channels for simultaneous multi-angle monitoring\n- 3 million pixels per lens for high-resolution, crystal-clear imaging\n- Wireless WiFi connection for seamless remote viewing via smartphone app\n- Automatic tracking and beep function to lock, follow, and alert you about moving objects such as cars, pets, or humans\n- Built-in microphone and speaker supporting real-time two-way audio calls\n- P66 waterproof and dustproof rating with a durable ABS plastic frame ideal for any environment",
        price: 999.99,
        images: {
            "Outdoor Dual Lens Waterproof Wi-Fi Camera": "https://localtechza.co.za/images/DIY-Security%28A%29/s1df57036e7b6497aa1ce84d2c76de06.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/DIY-Security%28A%29/sf769930874bb433d9a2ccda1a0b50ba.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/s59134e3156d24cdcb9d007c2993fdcd.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/s7091cb0283614d9080a87f09d0a1b39.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/sfba406150a9c446885ace69f0e8e661.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/s09a38f1e672d4ba2a92e2821572ca20.webp"
        ],
        options: [],
        category: "Security Tech"
    },

    {
        id: 105,
        handle: "dual-lens-wifi-security-camera",
        title: "Dual Lens Wifi Security camera",
        description: "Enhance your home or business security with this advanced dual-lens WiFi security camera. Designed for versatile indoor and outdoor monitoring, this camera combines high-resolution imaging with smart detection features to keep your property safe. With easy wireless setup and robust functionality, it is an ideal choice for anyone looking to upgrade their security system.\n\n- Model: Wifi Security camera\n- Resolution: Main resolution: 1920x2160; Sub resolution: 800x896\n- Frame Rate: 12 fps\n- Light Source: 11 infrared+12 white light\n- Lighting Mode: Starlight full color/infrared night vision/dual light alert\n- Minimum Illumination: Color: 0.01Lux @ (F1.2, AGC ON), 0 Lux with IR; Black and white: 0.001 Lux @ (F1.2, AGC ON), 0 Lux with IR\n- Shutter: 1/50 (1/60) seconds to 1/10000 seconds\n- Focal Length: F1.4 x 3.6mm + F1.4 x 6mm\n- Video Format: H.265AI\n- Sensors: 2pcs 2MP 1/2.8\" SC233A CMOS\n- Network Interface: 10M/100M adaptive Ethernet port\n- Wireless Standard: IEEE802.11b/g/n\n- Frequency Range: 2.4GHz -2.4835GHz\n- Power Supply: DC 12V, power consumption: 10W\n\nLocal storage interface:\nTF card maximum 256GB (not included)\n\nPROTOCOL SUPPORT:\nNETIP protocol, support onvif protocol\n\n- Human shape detection, tracking, bidirectional voice, cloud storage, and one click recovery\n\nDUAL LIGHT SUPPORT:\nSupport dual light, human shape and intelligence (line mixing, area care, etc.)\n\nNOISE REDUCTION:\nSupport 2D/3D noise reduction and digital wide dynamic\n\nVIDEO COMPRESSION:\nAdvanced H.265 AI video compression technology, ultra-low bit rate, high-definition image quality\n\nLIGHTNING PROTECTION:\nLightning protection, in accordance with international standard IEC61000-4-5\n\nONVIF PROTOCOL:\nSupport ONVIF protocol and access to third-party backend/platform\n\nMOBILE MONITORING:\nSupport mobile phone monitoring (iOS, Android)\n\nCLOUD TECHNOLOGIES:\nSupport a variety of cloud technologies to achieve network penetration, front-end and back-end docking, and push alarm information to mobile phones and other functions\n\nSUPPORTED PROTOCOL:\nNETIP protocol, support onvif protocol\n\n- Support human shape detection, tracking and capturing\n\nSUPPORTED LIGHTING:\nSupport wired and wireless network connection\n\nBOX CONTENTS:\nWhat's in the box?\n- Dual lens WiFi security camera\n- Power adapter\n- Mounting hardware\n- Quick start guide",
        price: 900.99,
        images: {
            "Dual Lens Wifi Security camera": "https://localtechza.co.za/images/DIY-Security%28A%29/screenshot-2025-04-12-143725.webp"
        },
        allImages: [],
        options: [],
        category: "Security Tech"
    },


    // =====================
    // Lighting Tech
    // =====================
    {
        id: 140,
        handle: "night-light-charging-bluetooth-speaker",
        title: "Night Light Charging Bluetooth Speaker",
        description: "This night light charging Bluetooth speaker is a versatile addition to any home or office desk. Combining a wireless charger with an alarm clock and FM radio, it offers a practical solution for keeping your devices powered while enjoying high-fidelity sound. The colourful LED lights and multiple playback options make it a great companion for working, studying, or relaxing.\n\n- Type: Bluetooth Speaker\n- Features: Wireless Charger Alarm Clock FM Radio LED Light Memory Card Slot U Disk Playback\n- Connectivity: Bluetooth",
        price: 299.99,
        images: {
            "Night Light Charging Bluetooth Speaker": "https://localtechza.co.za/images/Lighting-Tech%28A%29/619gjwb0vcl-ac-sl1000.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/1-57259e2f-4dbc-4dd4-921f2-097862d732ddd-1-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/5c7735d804-29-large-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/full-body-shot-1584734-1280-1-1.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/619gjwb0vcl-ac-sl1000-1.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 122,
        handle: "rgb-car-ambient-interior-lighting-strip-with-app-control",
        title: "RGB Car Ambient Interior Lighting Strip with App Control",
        description: "Give your car's interior a stylish glow with this RGB ambient lighting strip. Designed for car enthusiasts who want to upgrade their vehicle's interior, these flexible strips fit neatly along trims and panels. With full RGB colour range and brightness control, you can create the perfect atmosphere for night driving, road trips or as a gift for car lovers.\n\n- App Control: Control from your phone via app\n- Colour Range: Full RGB colour range\n- Brightness: Brightness control\n- Flexibility: Flexible strips fit neatly along trims and panels\n- Music Sync: Music sync and dynamic lighting modes\n- Installation: Easy installation\n- Perfect For: Car enthusiasts, night driving, road trips and gifts for car lovers",
        price: 299.99,
        images: {
            "RGB Car Ambient Interior Lighting Strip with App Control": "https://localtechza.co.za/images/Lighting-Tech%28A%29/designer-24.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/designer-23.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 113,
        handle: "white-and-blue-double-beam-headlight",
        title: "White and Blue Double Beam Headlight",
        description: "The White and Blue Double Beam Headlight is the ultimate hands-free lighting solution for outdoor enthusiasts. Whether you are camping, hiking, night fishing or exploring caves, this powerful headlight provides bright, adjustable illumination exactly when and where you need it. With a secure, adjustable fit and dependable performance, it ensures you can enjoy your nighttime adventures safely and clearly.\n\n- Double Beam Type: Double Beam\n- Headlight Features: Adjustable headband Built-in battery\n- Users: Users rave about how the headlight has transformed their night excursions\n- Sentiment: One camper shared, “This headlight made cave exploration safe and enjoyable. The light is incredibly bright, and the fit is comfortable for hours of wear.”",
        price: 199.99,
        images: {
            "White and Blue Double Beam Headlight": "https://localtechza.co.za/images/Lighting-Tech%28A%29/white-and-blue-double-beam-headlight.webp"
        },
        allImages: [],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 112,
        handle: "sound-activated-led-disco-ball",
        title: "Sound Activated LED Disco Ball",
        description: "Whether you're hosting a birthday, a family gathering, or a festive celebration, the Sound Activated LED Disco Ball is the perfect way to bring your party to life. This compact yet powerful lighting solution transforms any space with vibrant, swirling effects that sync with the rhythm of your music, creating an exciting atmosphere that keeps guests entertained and energized throughout the night. Its sound-activated design and remote control make it easy to customize the mood, ensuring your events are truly unforgettable.\n\n- Sound activated design captures nearby beats and changes colors and rotation speed in sync with the music\n- Remote control for complete mood customization with solid colors or multicolored modes\n- Durable high-toughness plastic construction with a firm bracket allows simple installation on tables, walls, tents, or even car roofs",
        price: 189.99,
        images: {
            "Sound Activated LED Disco Ball": "https://localtechza.co.za/images/Lighting-Tech%28A%29/abb5f44625c8d3954fd771f761c66202.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/db1.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/db3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/db2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/db.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 110,
        handle: "solar-garden-led-decorative-lights-10m",
        title: "Solar Garden LED Decorative Lights (10m)",
        description: "Solar-powered outdoor lighting is a practical and attractive way to enhance your garden or patio without the hassle of cables or power points. These decorative string lights let you create a beautiful atmosphere in any outdoor space, perfect for garden parties, festive seasons, or simply enjoying evening gatherings. Designed for ease of use, they harness solar energy to provide vibrant, multi-colour illumination exactly where you need it.\n\nWeather-resistant design: Featuring an IP44 rating, these lights withstand rain and moisture, making them ideal for year-round outdoor use.\nDurable construction: Made from quality plastic and LED bulbs to ensure long-lasting brightness and performance.\n\n- Easy to install: Simply position the solar panel module and lights, then watch as your space comes alive.\n- Weather-resistant design: Featuring an IP44 rating, these lights withstand rain and moisture, making them ideal for year-round outdoor use.\n- Durable construction: Made from quality plastic and LED bulbs to ensure long-lasting brightness and performance.\n- Loved by customers: “These lights completely changed our backyard ambiance—easy to set up and incredibly charming,” reports a satisfied user.\n\nEnhance your garden’s atmosphere while saving energy and avoiding complicated wiring with these solar decorative lights. Brighten your outdoor moments with ease and style—order your set today and enjoy vibrant, eco-friendly illumination all year round!",
        price: 150.99,
        images: {
            "Solar Garden LED Decorative Lights (10m)": "https://localtechza.co.za/images/Lighting-Tech%28A%29/2full-bod2y-362236-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/4.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/1.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/2.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 107,
        handle: "intelligent-led-string-wire-lights-15m-150leds",
        title: "Intelligent LED String Wire Lights (15m)(150leds)",
        description: "Illuminate your outdoor adventures with these intelligent LED string wire lights, perfect for camping and backyard gatherings. The 15-metre length with 150 bright LEDs creates a vibrant atmosphere for any occasion. Featuring waterproof design and adjustable settings, this USB-powered lighting solution offers both style and functionality.\n\n- Features: Adjustable\n- Light Color: other\n- Material: Plastic\n- Power Source Type: Corded Electric\n- Special Feature: Adjustable",
        price: 200.99,
        images: {
            "Intelligent LED String Wire Lights (15m)(150leds)": "https://localtechza.co.za/images/Lighting-Tech%28A%29/51mqelnthll-ac-sx679.webp"
        },
        allImages: [],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 104,
        handle: "decorative-christmas-novelty-string-lights-3m",
        title: "Decorative Christmas Novelty String Lights (3m)",
        description: "Add a touch of festive sparkle to your holiday setup with these stunning decorative Christmas string lights. Measuring 3 metres in length, they are perfect for draping over mantels, wrapping around trees, or creating a beautiful backdrop for your celebrations. These LED curtain lights feature classic Christmas ornaments and durable PVC construction, making them an ideal and practical choice for any holiday backdrop decoration. Create a warm, romantic, and gorgeous atmosphere that will delight you and your families throughout the festive season.",
        price: 199.99,
        images: {
            "Decorative Christmas Novelty String Lights (3m)": "https://localtechza.co.za/images/Lighting-Tech%28A%29/0005-row-1-co87lumn-54141-12.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/0005-row-1-co87lumn-556314141-12.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/0005-row-1-cfdfwsolumn-541141-12.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/0005-row-1-column-541141115-12.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },


    // =====================
    // Lifestyle Tech
    // =====================
    {
        id: 120,
        handle: "light-chaser-smart-backpack",
        title: "Light Chaser Smart Backpack",
        description: "The Light Chaser Smart Backpack is a versatile and practical choice for daily commutes and weekend adventures. Designed with a 40-litre capacity and durable nylon construction, this backpack offers ample space for your essentials while keeping you protected with its included rain cover. Its smart design features a single main compartment and thoughtful dimensions, making it an ideal companion for anyone seeking reliability and style on the go.\n\n- Capacity: 40 l\n- Dimensions: W x H: 18 x 48 cm\n- Depth: 36 cm\n- Material: Nylon\n- With Rain Cover: Yes\n- Type: Backpack",
        price: 1799.99,
        images: {
            "Light Chaser Smart Backpack": "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/36-light-chaser-smart-backpack-s.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/45-led-motorcycle-backpack-box-5.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/45-led-motorcycle-backpack-box-5-1.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/45-led-motorcycle-backpack-box-5-2.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/45-led-motorcycle-backpack-box-5-3.webp"
        ],
        options: [],
        category: "Lifestyle Tech"
    },


    // =====================
    // Mobile Tech
    // =====================
    {
        id: 142,
        handle: "power-adapter-c-type-20w-cable-excluded",
        title: "Power Adapter (C-Type)(20W)(Cable excluded)",
        description: "This ultra-compact adapter delivers up to 20 watts of power, enabling rapid charging for compatible devices. Its clean white finish and two-prong plug suit most European outlets, while the C-port provides a universal connection for modern gadgets.\n\n- Power Type: Adapter\n- Connector Type: C-Type\n- Port Configuration: 2-prong plug\n- Suitable For: European outlets\n- Cable Inclusion: Cable excluded",
        price: 99.99,
        images: {
            "Power Adapter (C-Type)(20W)(Cable excluded)": "https://localtechza.co.za/images/Mobile-Tech%28A%29/13.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/copilot-20260512-114458.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/screenshot2024-01-03193738.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 141,
        handle: "portable-power-bank-20-000mah",
        title: "Portable Power Bank (20,000mAh)",
        description: "A reliable power bank is the perfect solution for anyone who needs to keep their phone charged throughout the day. Whether you are working remotely, traveling, or simply on the go, this 20,000mAh portable power bank ensures your devices stay powered and ready, so you never have to worry about a dead battery interrupting your plans.\n\n- Capacity: 20,000mAh\n- Output: 3A (max)\n- Features: Calibrated compass Flashlight Solar charging option\n- Portable: Compact and sturdy design for daily use and travel",
        price: 299.99,
        images: {
            "Portable Power Bank (20,000mAh)": "https://localtechza.co.za/images/Mobile-Tech%28A%29/ggggggg.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/rrr.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/ggggggggggr.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/jjj.webp"
        ],
        options: [],
        category: "Mobile Tech",
        status: "draft"
    },

    {
        id: 138,
        handle: "multi-angle-portable-phone-stand",
        title: "Multi-Angle Portable Phone Stand",
        description: "Multi-Angle Portable Phone Stand is the perfect solution for anyone who wants to enjoy hands-free viewing of their device. Whether you are working at your desk, watching videos in the kitchen, or video calling from the couch, this stand offers the flexibility you need.\n\nDesigned with a compact and portable form factor, it easily fits into any bag, making it ideal for use at home, in the office, or on the go. Its sleek design ensures it complements any workspace while providing the stability and flexibility your phone deserves.",
        price: 50.99,
        images: {
            "Multi-Angle Portable Phone Stand": "https://localtechza.co.za/images/Mobile-Tech%28A%29/2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/1.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/3.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 137,
        handle: "multi-adapter-solar-powerbank-8000mah",
        title: "Multi Adapter Solar Powerbank (8000mAh)",
        description: "Stay charged no matter where life takes you with our Solar Power Bank — the perfect blend of portability, durability, and sustainable energy. Designed for adventurers, travelers, and everyday use, this powerful device harnesses the sun’s energy to keep your devices running, even when you’re off the grid.\n\n- Power Capacity: 8000mAh\n- Solar Charging: Support\n- Usb Charging: Support\n- Fast Charging: 2.1A\n- Built-In Cables: 4 cables Built-in USB charging cable Integrated Micro USB cable Built-in Type-C cable Integrated cable for Apple\n- Led Display: LED digital display\n- Flashlight: Dual LED flashlight\n- Outputs: Dual USB output\n- Additional Features: With solar panel With strap",
        price: 299.99,
        images: {
            "Multi Adapter Solar Powerbank (8000mAh)": "https://localtechza.co.za/images/Mobile-Tech%28A%29/bathroom-11.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/bathroom-12.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/bathroom-15.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/bathroom-10.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/screenshot2026-03-08171650.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/bathroom-14.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/bathroom-13.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 136,
        handle: "mini-pocket-wireless-bluetooth-thermal-printer",
        title: "Mini Pocket Wireless Bluetooth Thermal Printer",
        description: "The compact Mini Pocket Wireless Bluetooth Thermal Printer, designed for users who need portable printing on the go. Whether you are a student, office worker, or creative enthusiast, this pocket printer offers a seamless solution for printing photos, labels, and documents without the bulk of traditional setups. With instant Bluetooth connectivity and thermal technology, you can enjoy quick, clear prints wherever you are.\n\n- Model: Wireless Bluetooth Thermal Printer\n- Connectivity: Bluetooth 4.0\n- Battery: 1000mAh\n- Printing Technology: Thermal\n- Features: Instant wireless Bluetooth connection High-quality thermal prints even with small fonts Durable battery providing up to 15 hours of continuous use",
        price: 399.99,
        images: {
            "Mini Pocket Wireless Bluetooth Thermal Printer": "https://localtechza.co.za/images/Mobile-Tech%28A%29/362092.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/41ewzoi5cks-sl1054.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/51gkc0rvqks-sl1200.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/61diqgoures-sl1200.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/61dncysjzys-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/61hk5rrtses-sl1200.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/61ie48ckkcs-sl1200.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/61ojohgc-fs-sl1200.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/61rb-9vames-sl1200.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/71hjvzwekgs-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/71utuax9dts-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/71wapcholjs-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/81bhavhswms-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/81c8nnzrscs-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/81zw6nygo7s-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/167.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/1234.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/6126yzvg40s-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/361091.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/3610912.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 135,
        handle: "magnetic-screen-sharing-bluetooth-selfie-screen",
        title: "Magnetic Screen Sharing Bluetooth Selfie Screen",
        description: "Enhance your mobile setup with this versatile Magnetic Screen Sharing Bluetooth Selfie Screen. Designed for users who want wireless screen sharing and Bluetooth selfie control, it packs six essential functions into a sleek, built-in battery design. Whether you are streaming video, capturing photos remotely, or enjoying crystal-clear audio, this accessory delivers next-level convenience without the clutter of extra cables or adapters.\n\n- Clips onto any compatible smartphone via a strong magnetic mount\n- Mirror your screen to a larger display\n- Trigger photos or videos remotely via Bluetooth\n- Integrated audio transmission\n- Six essential functions packed into one device\n- Built-in battery design for wireless operation\n- Transform your device with wireless screen sharing, Bluetooth selfie control, and six essential functions packed into a sleek, built-in battery design. Combine hands-free video streaming, crystal-clear audio, and next-level selfies in one magnetic smartphone accessory.",
        price: 850.99,
        images: {
            "Magnetic Screen Sharing Bluetooth Selfie Screen": "https://localtechza.co.za/images/Mobile-Tech%28A%29/addaheading-35.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/17-2.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/61eawmzfol-sy355.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/71dacwd0p3l-ac-sx569-1.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/addaheading-30.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/addaheading-31.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/addaheading-32.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/addaheading-33.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/addaheading-34.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/addaheading-36.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 133,
        handle: "lazy-arm-phone-holder",
        title: "Lazy Arm Phone Holder",
        description: "For those long hours scrolling through your favourite content, neck strain and poor posture can really put a damper on your relaxation. The Lazy Arm Phone Holder offers a smart solution to keep your device at the perfect angle, supporting your cervical spine and allowing you to enjoy hands-free viewing whether you're lying down or sitting up. Say goodbye to uncomfortable positions and hello to a more comfortable, productive way to use your phone or tablet.\n\n- Model: Phone Holder\n- Device Compatibility: Mobile phones and tablets sized 4 to 10 inches\n- Material: Skin-friendly U-shaped pillow and adjustable bracket\n- Features: Adjustable bracket angle and height Soft, skin-friendly U-shaped pillow Stable and non-slip design\n- Solutions: Experience the freedom to use your phone or tablet comfortably without neck pain, enhance your posture, and protect your cervical spine",
        price: 399.99,
        images: {
            "Lazy Arm Phone Holder": "https://localtechza.co.za/images/Mobile-Tech%28A%29/71qhs7czvbl-ac-sx425.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/711yqzhjdll-ac-sx425.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/61yfwuq3bzl-ac-sx425.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/71ggq3hkqwl-ac-sx425.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 132,
        handle: "kouvolsen-type-c-usb-fast-data-cable-3a-100cm",
        title: "KOUVOLSEN Type-C USB Fast Data Cable 3A 100cm",
        description: "This KOUVOLSEN Type-C USB Fast Data Cable is perfect for anyone needing reliable connectivity. Designed for fast charging and quick data transfers, it’s a practical addition to any desktop setup or mobile workstation.",
        price: 99.99,
        images: {
            "KOUVOLSEN Type-C USB Fast Data Cable 3A 100cm": "https://localtechza.co.za/images/Mobile-Tech%28A%29/oyl6wplyjefbuphymhl.webp"
        },
        allImages: [],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 131,
        handle: "kouvolsen-quick-acting-20w-fast-travel-charger",
        title: "Kouvolsen Quick-Acting 20W Fast Travel Charger",
        description: "The Kouvolsen Quick-Acting 20W Fast Travel Charger, a reliable wall charger built for quick top-ups at home or on the road. This compact charger delivers 20W fast-charging output, making it perfect for keeping your devices powered up wherever you are. Whether you are at your desk or travelling, the Quick-Acting 20W ensures your gadgets charge efficiently and safely.\n\n- Model: Quick-Acting 20W Fast Travel Charger\n- Output Power: 20W\n- Size: Compact\n- Type: Wall Charger\n- Features: Quick top-ups at home or on the road\n\n20W fast-charging output\n\nCompact size for easy packing\n\nBrand new, quality-checked and ready to use",
        price: 150.99,
        images: {
            "Kouvolsen Quick-Acting 20W Fast Travel Charger": "https://localtechza.co.za/images/Mobile-Tech%28A%29/love-led-neon-sign-2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/priza-antaptoras-fortisths-2-510x510.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/priza-antaptoras-fortisths-1-510x510.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 129,
        handle: "findergo-smart-anti-loss-tracker-iphone-only",
        title: "FinderGo Smart Anti‑Loss Tracker (iPhone Only)",
        description: "The FinderGo Smart Anti‑Loss Tracker is a compact, circular device designed to keep your essentials safe and easy to find. Seamlessly pairing with your iPhone via a dedicated app, it helps you locate misplaced items such as keys, bags, bottles, toys, or bicycles in seconds. Its lightweight and discreet design makes it a versatile addition to everyday belongings, providing peace of mind with reliable tracking technology for any lifestyle.\n\n- Model: Smart Anti‑Loss Tracker\n- Type: Smart tracker\n- Compatibility: iPhone only\n- Features: Smartphone integration Multi‑item versatility Compact design Easy setup Reliable tracking\n\nWhat's in the box?\nFinderGo Smart Anti‑Loss Device",
        price: 150.99,
        images: {
            "FinderGo Smart Anti‑Loss Tracker (iPhone Only)": "https://localtechza.co.za/images/Mobile-Tech%28A%29/71pdrsa0tql-ac-sl1500.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/71zvugqplhl-ac-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/71asuwd6l3l-ac-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/71pceyp46vl-ac-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/71hqygplkql-ac-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/71jkds7qsvl-ac-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/81-2qboetvl-ac-sl1500.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 128,
        handle: "fast-data-cable-3a-multi-connector-set-lightning-type-c-micro",
        title: "Fast Data Cable 3A Multi-Connector Set (Lightning/Type-C/Micro)",
        description: "The Fast Data Cable 3A Multi-Connector Set is a versatile charging solution for modern devices. This multi-connector set supports Lightning, Type-C, and Micro connections, making it perfect for users with multiple gadgets. With 3A fast-charge rating, it ensures quicker top-ups for your phone or tablet.\n\n- Type: Multi-Connector Set\n- Connector Types: Lightning Type-C Micro\n- Fast-Charge Rating: 3A\n- Features: Three connector types cover most phones and devices",
        price: 150.99,
        images: {
            "Fast Data Cable 3A Multi-Connector Set (Lightning/Type-C/Micro)": "https://localtechza.co.za/images/Mobile-Tech%28A%29/0021dd-94f51f8739644842b3501c49378836ef-mv2.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/0021dd-94f51f8739644842b3501c49378836ef-mv2-2.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 126,
        handle: "65w-pd-qc3-0-fast-travel-charger",
        title: "65W PD & QC3.0 Fast Travel Charger",
        description: "Keep your tech powered up on the go with the 65W PD & QC3.0 Fast Travel Charger. This versatile charger delivers fast, reliable charging for laptops, phones and tablets, making it the perfect single adapter for your entire setup. Its compact, foldable design and intelligent power delivery ensure you stay connected wherever your journey takes you.\n\n- Output Power: 65W\n- Charging Protocols: Power Delivery (PD) Quick Charge 3.0 (QC3.0)\n- Device Compatibility: Laptops Phones Tablets\n- Design Features: Compact housing Foldable pins\n- Automatically detects connected device Delivers optimal charging speed\n- Protection: Overheating protection Overcurrent protection Short-circuit protection\n- Connectivity: USB-C USB-A",
        price: 399.99,
        images: {
            "65W PD & QC3.0 Fast Travel Charger": "https://localtechza.co.za/images/Mobile-Tech%28A%29/copilot-20260913-112230.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/download-25.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 125,
        handle: "40w-dual-usb-c-quick-charger-travel-adapter",
        title: "40W Dual USB-C Quick Charger Travel Adapter",
        description: "A compact 40W dual USB-C charger designed to power up phones, tablets, earbuds and other USB-C gadgets on the go. Perfect for home, office or travel, it delivers fast, safe charging without taking up much space.\n\n40W Dual USB-C Quick Charger Travel Adapter\n\nPOWER OUTPUT:\n\n40W total output across two USB-C ports\n\nSMART CHARGING:\n\nSmart power distribution for simultaneous charging\n\nDESIGN:\n\nCompact, travel-friendly design with foldable pins\n\nPROTECTION:\n\nBuilt-in overheating, overcurrent, and short-circuit protection\n\nCOMPATIBILITY:\n\nCompatible with most USB-C phones, tablets, and accessories\n\n- A reliable, fast-charging companion for home, office, and travel.",
        price: 299.99,
        images: {
            "40W Dual USB-C Quick Charger Travel Adapter": "https://localtechza.co.za/images/Mobile-Tech%28A%29/download-12.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/copilot-20260913-112817.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 124,
        handle: "3in1-zinc-alloy-charging-cable",
        title: "3in1 Zinc Alloy Charging Cable",
        description: "For busy individuals and tech enthusiasts alike, managing multiple cables for Micro USB, Type-C, and Lightning devices often results in clutter and wasted time. This 3in1 Zinc Alloy Charging Cable is designed to simplify your charging experience by offering a fast, versatile solution that handles all your charging needs in one sleek device.\n\n- Connector Type: Micro USB, Type-C, Lightning\n- Current: 6A\n- Power: 120W\n- Indicator Light: Yes\n- Material: Zinc Alloy",
        price: 150.99,
        images: {
            "3in1 Zinc Alloy Charging Cable": "https://localtechza.co.za/images/Mobile-Tech%28A%29/3-in-1-zinc-alloy-charging-cable-5.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/3-in-1-zinc-alloy-charging-cable-1.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/3-in-1-zinc-alloy-charging-cable.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/3715sjibwwal-ac-sl1500.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/3-in-1-zinc-alloy-charging-cable-4.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/3-in-1-zinc-alloy-charging-cable-3.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/3-in-1-zinc-alloy-charging-cable-2.webp"
        ],
        options: [],
        category: "Mobile Tech",
        status: "draft"
    },


    // =====================
    // Audio Tech
    // =====================
    {
        id: 130,
        handle: "headphones-with-hanging-earbuds-2-earpieces",
        title: "Headphones with Hanging Earbuds (2 Earpieces)",
        description: "These hanging earbuds offer a unique and comfortable listening experience with wireless Bluetooth freedom. Perfect for on-the-go use, they feature a secure hanging design and stable connection for your daily music and calls.\n\nBluetooth\n\nSUPPORTED PROTOCOLS:\nA2DP, AVRCP, HFP\n\nTRANSMISSION DISTANCE:\n10 meters\n\nHEADPHONE BATTERY:\n30 mAh\n\nMACHINE CELL BATTERY:\n200 mAh\n\nSPEAKER SIZE:\nF14.2mm Copper Ring Speaker\n\nMACHINE CELL SIZE:\n57*54*42mm/2.24x2.13x1.65inch\n\nCOLOR BOX SIZE:\n115*92*36mm\n\nGROSS WEIGHT:\n75g\n\nWHAT'S IN THE BOX?\n- 2 Earpieces\n- Charging Case",
        price: 299.99,
        images: {
            "Headphones with Hanging Earbuds (2 Earpieces)": "https://localtechza.co.za/images/Mobile-Tech%28A%29/sfbc99c259937464b800e555137f5451.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/sedc15b3e7ef14d9bb3f499731005d06.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/s1c239debf9784fb6af4a0c4f756e32a.webp"
        ],
        options: [],
        category: "Audio Tech"
    },


    // =====================
    // Creator Tech
    // =====================
    {
        id: 143,
        handle: "professional-aluminum-tripod",
        title: "Professional Aluminum Tripod",
        description: "Crafted for creators who demand stability and precision, this professional tripod delivers reliable performance for a wide range of shooting setups. Featuring a robust aluminum construction and thoughtful design elements, it offers the flexibility and support needed for both photography and video work. Whether you are setting up a camera for a studio session or an outdoor shoot, this tripod provides a solid foundation that won't let you down.\n\n- Model: 3160S=70CM\n- Quick Release Plate: 1/4'screw\n- Gear Elevator: Geared elevator\n- Leg Configuration: 3 Section aluminum legs with brace\n- Carrying Case: Carrying case included\n\nWhat's in the box?\nCarrying case included\n\n- Quick release plate with 1/4'screw\n- Geared elevator\n- 3 Section aluminum legs with brace\n- Carrying case included",
        price: 250.99,
        images: {
            "Professional Aluminum Tripod": "https://localtechza.co.za/images/Creator-Tech%28A%29/1full-body-shot-236-1-d.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Creator-Tech%28A%29/2full-bod2y-2shot-236-1d.webp",
            "https://localtechza.co.za/images/Creator-Tech%28A%29/2full-body-2shot-236-1d.webp",
            "https://localtechza.co.za/images/Creator-Tech%28A%29/3715sjibwwal-2ac-sl1500d.webp"
        ],
        options: [],
        category: "Creator Tech",
        status: "draft"
    },

    {
        id: 139,
        handle: "multifunctional-tripod",
        title: "Multifunctional Tripod",
        description: "A multifunctional tripod is the perfect companion for photographers and videographers who need stability and flexibility. Whether you are setting up a camera or using your smartphone, this universal stand offers smooth service and reliable performance for years of creative projects.",
        price: 150.99,
        images: {
            "Multifunctional Tripod": "https://localtechza.co.za/images/Creator-Tech%28A%29/3715sjibwwal-ac-sl1500.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Creator-Tech%28A%29/2full-body-shot-236-1.webp",
            "https://localtechza.co.za/images/Creator-Tech%28A%29/p2.webp",
            "https://localtechza.co.za/images/Creator-Tech%28A%29/1full-body-shot-236-1.webp",
            "https://localtechza.co.za/images/Creator-Tech%28A%29/p.webp",
            "https://localtechza.co.za/images/Creator-Tech%28A%29/p1.webp"
        ],
        options: [],
        category: "Creator Tech"
    },

];

export default products;
