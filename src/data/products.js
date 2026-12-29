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
        id: 216,
        handle: "refurbished-dell-vostro-3671-mini-tower-i5-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - DELL VOSTRO 3671 MINI TOWER - i5 - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The Dell Vostro 3671 Mini Tower delivers reliable, cost‑effective performance for home offices and small business desks. This refurbished desktop PC combines a capable Intel processor with fast SSD storage, making it an ideal everyday computing solution for users who need dependable speed without enterprise pricing.\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nVostro 3671\n\nFORM FACTOR:\nMini Tower\n\nPROCESSOR:\nIntel® Core™ i5-9400\n\nCPU SPEED:\n2.80GHz\n\nCORES – THREADS:\n6 Cores – 6 Threads\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid-State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nOPTICAL DRIVE:\n\nNETWORKING:\nEthernet LAN\n10/100/1000Base-T(X)\n\nPORTS:\nUSB 2.0: 4\nUSB 3.0: 2\nHDMI 1.4\nLAN Port\nVGA\nHeadphone & Microphone jacks\nStereo Line-in, Speakers Line-out\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Vostro 3671\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 5500.00,
        images: {
            "REFURBISHED - DELL VOSTRO 3671 MINI TOWER - i5 - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Desktop%20PCs/refurbished-dell-vostro-3671-mini-tower-i5-8gb-ddr4-256gb-ssd-computer-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-dell-vostro-3671-mini-tower-i5-8gb-ddr4-256gb-ssd-computer-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-dell-vostro-3671-mini-tower-i5-8gb-ddr4-256gb-ssd-computer-3.webp"
        ],
        options: [],
        category: "Desktop PCs"
    },

    {
        id: 173,
        handle: "dell-pro-slim-qcs1250-ultra-5-235-16gb-ddr5-512gb-nvme-dell-se2426h-24inch-computer-set-demo",
        title: "DELL PRO SLIM QCS1250 - ULTRA 5 235 - 16GB DDR5 - 512GB NVME - DELL SE2426H - 24INCH - COMPUTER SET - DEMO",
        description: "The Dell Pro Slim QCS1250 delivers modern, high-performance computing in a compact Slim design that fits seamlessly into any professional workspace. Powered by the Intel Core Ultra 5 Processor 235 with DDR5 memory and fast NVMe storage, this system handles demanding office tasks and everyday business operations with ease. Bundled with a brand-new 24-inch Full HD monitor, it provides a complete, ready-to-use setup perfect for home offices or corporate environments looking for reliability and space efficiency.\n\nREFURBISHED GRADE: Demo no box\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nPro Slim QCS1250\n\nFORM FACTOR:\nSlim PC\n\nPROCESSOR:\nIntel® Core™ Ultra 5 Processor 235 (Series 2)\n\nEFFICIENT-CORE BASE FREQUENCY:\n2.9GHz\n\nPERFORMANCE-CORE BASE FREQUENCY:\n3.4GHz\n\nEFFICIENT-CORE MAX TURBO FREQUENCY:\n4.4GHz\n\nPERFORMANCE-CORE MAX TURBO FREQUENCY:\n5GHz\n\nPROCESSOR CORES – THREADS:\n14\n14\n\nMEMORY:\n16GB DDR5\n\nSTORAGE:\n512GB NVMe Solid State Drive\n\nGRAPHICS:\nIntel® Graphics\n\nOPTICAL DRIVE:\n\nNETWORKING:\nEthernet LAN\n\nPORTS & CONNECTIVITY:\nFront Ports\n2 × USB 2.0\n1 × USB 3.2 Gen 1\n1 × USB-C (Gen 1)\n1 × headset jack\n\nRear Ports\n2 × USB 3.2 Gen 1\n1 x DisplayPort\n1 x HDMI\n1 x RJ-45 Ethernet (1GbE)\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY SPECIFICATIONS:\nDell SE2426H 24-inch Full HD Monitor (NEW BOXED)\n\nDisplay Size:\n24-inch\n\nResolution:\nFull HD (1920 × 1080)\n\nPanel Type:\nIPS LED\n\nRefresh Rate:\n144Hz\n\nResponse Time:\n1ms MPRT\n\nAspect Ratio:\n16:9\n\nBrightness:\n300 cd/m²\n\nContrast Ratio:\n1000:1\n\nViewing Angles:\n178° horizontal / 178° vertical\n\nColour Support:\n16.7 million colours\n\nAdaptive Sync:\nAMD FreeSync\n\nScreen Surface:\nAnti-glare\n\nConnectivity:\n2 × HDMI 1.4\n\nVESA Mounting:\n100 × 100 mm\n\nStand Adjustments:\nTilt (-5° to +21°)\n\nColour:\nBlack\n\nWhat's in the box?\n- Dell Pro Slim QCS1250\n- Dual Power Cable OR 2 X Single Power Cables\n- 24 Inch Screen\n- 1 x Display Cable\n- 1 x FREE Wired Keyboard\n- 1 x FREE Wired Mouse\n\nWARRANTY:\nDell ProSupport (Until January 24, 2029)",
        price: 16950.00,
        images: {
            "DELL PRO SLIM QCS1250 - ULTRA 5 235 - 16GB DDR5 - 512GB NVME - DELL SE2426H - 24INCH - COMPUTER SET - DEMO": "https://localtechza.co.za/images/Desktop%20PCs/dell-pro-slim-qcs1250-ultra-5-235-16gb-ddr5-512gb-nvme-dell-se2426h-24inch-computer-set-demo-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/dell-pro-slim-qcs1250-ultra-5-235-16gb-ddr5-512gb-nvme-dell-se2426h-24inch-computer-set-demo-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/dell-pro-slim-qcs1250-ultra-5-235-16gb-ddr5-512gb-nvme-dell-se2426h-24inch-computer-set-demo-3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/dell-pro-slim-qcs1250-ultra-5-235-16gb-ddr5-512gb-nvme-dell-se2426h-24inch-computer-set-demo-4.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/dell-pro-slim-qcs1250-ultra-5-235-16gb-ddr5-512gb-nvme-dell-se2426h-24inch-computer-set-demo-5.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/dell-pro-slim-qcs1250-ultra-5-235-16gb-ddr5-512gb-nvme-dell-se2426h-24inch-computer-set-demo-6.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/dell-pro-slim-qcs1250-ultra-5-235-16gb-ddr5-512gb-nvme-dell-se2426h-24inch-computer-set-demo-7.webp"
        ],
        options: [],
        category: "Desktop PCs"
    },

    {
        id: 169,
        handle: "refurbished-hp-pro-tower-290-g9-i5-12th-gen-16gb-ddr4-512gb-nvme-hp-p24-g5-24inch-computer-set",
        title: "REFURBISHED - HP PRO TOWER 290 G9 - I5 12TH GEN - 16GB DDR4 - 512GB NVME - HP P24 G5 - 24INCH - COMPUTER SET",
        description: "This refurbished HP Pro Tower 290 G9 desktop computer delivers reliable performance for everyday office tasks and general computing. Powered by an Intel Core i5-12th generation processor with 16GB of DDR4 memory and a 512GB NVMe solid state drive, it provides smooth multitasking and responsive performance. The inclusion of a new 24-inch HP P24 G5 monitor completes the setup, making it an ideal choice for home offices or small business environments that require a complete and capable computing solution.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nMAKE:\nHP\n\nMODEL:\nPro Tower 290 G9\n\nFORM FACTOR:\nTower\n\nCPU:\nIntel® Core™ i5-12400\n\nRAM:\n16GB DDR4\n\nSSD:\n512GB Solid State Drive\n\nGPU:\nIntel® UHD Graphics 730\n\nDISPLAY:\nNEW HP P24 G5 - 24INCH\n\n- Screen Size: 23.8-inch\n- Panel Type: IPS LCD\n- Resolution: Full HD (1920 x 1080)\n- Aspect Ratio: 16:9\n- Refresh Rate: Up to 75Hz\n- Brightness: 250 nits\n- Contrast Ratio: 1000:1\n- Response Time: 5ms GtG (with overdrive)\n- Viewing Angles: 178° horizontal / 178° vertical\n- Anti-Glare Screen\n- 3-Sided Micro-Edge Bezel\n\nConnectivity\n- 1 x HDMI 1.4\n- 1 x DisplayPort 1.2\n- 1 x VGA\n- HDCP Support\n- VESA Mount Compatible (100 x 100mm)\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\n- HP PRO TOWER 290 G9\n- Dual Power Cable OR 2 X Single Power Cables\n- 24 Inch Screen\n- 1 x Display cable\n- 1 x FREE Wired Keyboard\n- 1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 12950.00,
        images: {
            "REFURBISHED - HP PRO TOWER 290 G9 - I5 12TH GEN - 16GB DDR4 - 512GB NVME - HP P24 G5 - 24INCH - COMPUTER SET": "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-pro-tower-290-g9-i5-12th-gen-16gb-ddr4-512gb-nvme-hp-p24-g5-24inch-computer-set-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-pro-tower-290-g9-i5-12th-gen-16gb-ddr4-512gb-nvme-hp-p24-g5-24inch-computer-set-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-pro-tower-290-g9-i5-12th-gen-16gb-ddr4-512gb-nvme-hp-p24-g5-24inch-computer-set-3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-pro-tower-290-g9-i5-12th-gen-16gb-ddr4-512gb-nvme-hp-p24-g5-24inch-computer-set-4.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-pro-tower-290-g9-i5-12th-gen-16gb-ddr4-512gb-nvme-hp-p24-g5-24inch-computer-set-5.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-pro-tower-290-g9-i5-12th-gen-16gb-ddr4-512gb-nvme-hp-p24-g5-24inch-computer-set-6.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-pro-tower-290-g9-i5-12th-gen-16gb-ddr4-512gb-nvme-hp-p24-g5-24inch-computer-set-7.webp"
        ],
        options: [],
        category: "Desktop PCs"
    },

    {
        id: 167,
        handle: "refurbished-hp-z4-g4-tower-xeon-w-2145-64gb-ddr4-2-x-1tb-nvme-8tb-hdd-nvidia-quadro-p4000-autocad-workstation",
        title: "REFURBISHED - HP Z4 G4 TOWER - XEON W-2145 - 64GB DDR4 - 2 X 1TB NVME & 8TB HDD - NVIDIA QUADRO P4000 - AUTOCAD WORKSTATION",
        description: "This refurbished HP Z4 G4 workstation delivers the heavy-duty performance professionals need for CAD design, engineering tasks, and intense content creation. Powered by a Xeon W-2145 processor and paired with 64GB of DDR4 memory, it handles multitasking and demanding software with ease. The combination of fast NVMe storage and a large HDD provides ample space for large project files, while the NVIDIA Quadro P4000 graphics card ensures smooth visualisation and rendering. It is an ideal choice for architects, engineers, and creatives looking for a reliable, high-performance desktop solution.\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nZ4 G4\n\nFORM FACTOR:\nTower Workstation\n\nCPU:\nIntel Xeon W-2145\n\nBase Frequency:\n3.70Ghz\n\nMax Turbo Frequency:\n4.50GHz\n\nCores:\n8\n\nThreads:\n16\n\nRAM:\n64GB DDR4\n\nSSD:\n2 x 1TB NVMe Solid-State Drive\n\nHDD:\n1 x 8TB Hard Drive\n\nGPU:\nNvidia Quadro P4000\n\nGPU Memory:\n8GB GDDR5\n\nMemory Interface:\n256-bit\n\nCUDA Cores:\n1792\n\nOPTICAL DRIVE:\nNo Drive\n\nNETWORKING:\nEthernet LAN\n\nFRONT PORTS:\n4 x USB 3.0\nAudio combo jack\n\nREAR PORTS:\n6 x USB 3.0\n1 x Ethernet\n2 x PS/2 ports\nAudio line-in/out\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP Z4 G4 Tower Workstation\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 14950.00,
        images: {
            "REFURBISHED - HP Z4 G4 TOWER - XEON W-2145 - 64GB DDR4 - 2 X 1TB NVME & 8TB HDD - NVIDIA QUADRO P4000 - AUTOCAD WORKSTATION": "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-z4-g4-tower-xeon-w-2145-64gb-ddr4-2-x-1tb-nvme-8tb-hdd-nvidia-quadro-p4000-autocad-workstation-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-z4-g4-tower-xeon-w-2145-64gb-ddr4-2-x-1tb-nvme-8tb-hdd-nvidia-quadro-p4000-autocad-workstation-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-z4-g4-tower-xeon-w-2145-64gb-ddr4-2-x-1tb-nvme-8tb-hdd-nvidia-quadro-p4000-autocad-workstation-3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-z4-g4-tower-xeon-w-2145-64gb-ddr4-2-x-1tb-nvme-8tb-hdd-nvidia-quadro-p4000-autocad-workstation-4.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-hp-z4-g4-tower-xeon-w-2145-64gb-ddr4-2-x-1tb-nvme-8tb-hdd-nvidia-quadro-p4000-autocad-workstation-5.webp"
        ],
        options: [],
        category: "Desktop PCs",
        status: "out"
    },

    {
        id: 166,
        handle: "refurbished-dell-precision-3640-tower-i7-10th-gen-16gb-ddr4-512gb-ssd-nvidia-quadro-p620-computer-autocad-workstation",
        title: "REFURBISHED - DELL PRECISION 3640 TOWER - I7 10TH GEN - 16GB DDR4 - 512GB SSD - NVIDIA QUADRO P620 - COMPUTER - AUTOCAD WORKSTATION",
        description: "The Dell Precision 3640 Tower stands out as a powerful refurbished workstation built for professionals who need serious computing muscle. Featuring an Intel Core i7 10th generation processor, 16GB of DDR4 memory and a fast 512GB SSD, this machine handles demanding multitasking and large datasets with ease. The NVIDIA Quadro P620 graphics card provides reliable performance for design, CAD and creative workloads, making it an ideal choice for AutoCAD and other professional software.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nMAKE:\nDell\n\nMODEL:\nPrecision 3640\n\nFORM FACTOR:\nTower Workstation\n\nCPU:\nIntel® Core™ I7 10700\n\nRAM:\n16GB DDR4\n\nSSD:\n512GB Solid-State Drive\n\nGPU:\nNVIDIA Quadro P620 2GB\n\n- 2GB GDDR5\n- 128-bt\n- CUDA Cores: 512\n- Intel® UHD Graphics 630\n\nNETWORKING:\n- Ethernet LAN\n- Cabling technology - 10/100/1000Base-T(X)\n\nPORTS:\n- USB 2.0: 2\n- USB 3.0: 7\n- PS/2 ports: 2\n- Type-C: 1\n- RJ-45\n- Headphone & Microphone jacks\n- Stereo Line-in, Speakers Line-out\n- Display Ports: 2\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\n- Dell Precision 3640\n- Power Cable\n\nWARRANTY:\n12 Months",
        price: 12950.00,
        images: {
            "REFURBISHED - DELL PRECISION 3640 TOWER - I7 10TH GEN - 16GB DDR4 - 512GB SSD - NVIDIA QUADRO P620 - COMPUTER - AUTOCAD WORKSTATION": "https://localtechza.co.za/images/Desktop%20PCs/refurbished-dell-precision-3640-tower-i7-10th-gen-16gb-ddr4-512gb-ssd-nvidia-quadro-p620-computer-autocad-workstation-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-dell-precision-3640-tower-i7-10th-gen-16gb-ddr4-512gb-ssd-nvidia-quadro-p620-computer-autocad-workstation-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-dell-precision-3640-tower-i7-10th-gen-16gb-ddr4-512gb-ssd-nvidia-quadro-p620-computer-autocad-workstation-3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-dell-precision-3640-tower-i7-10th-gen-16gb-ddr4-512gb-ssd-nvidia-quadro-p620-computer-autocad-workstation-4.webp"
        ],
        options: [],
        category: "Desktop PCs"
    },

    {
        id: 150,
        handle: "refurbished-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-2",
        title: "REFURBISHED - LENOVO THINKCENTRE M920Z - I7 - 16GB DDR4 - 256GB SSD - 23.8 INCH - ALL IN ONE",
        description: "The Lenovo ThinkCentre M920z All-in-One desktop delivers powerful Intel Core i7 performance in a sleek, space‑saving design. Perfect for home offices or compact workspaces, this refurbished system combines a fast 256GB SSD with 16GB of DDR4 memory for smooth multitasking and responsive everyday computing.\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre M920Z\n\nFORM FACTOR:\nAll-in-One PC\n\nCPU:\nIntel Core I7 8700\n\nRAM:\n16GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nDISPLAY:\n23.8 inch HD\n16:9 Aspect Ratio\n\nAUDIO:\nHD Audio\n\nNETWORKING:\nEthernet LAN\nWi-Fi\n\nPORTS:\n6 x USB 3.0\n1 x LAN Port\nHeadphone & Microphone combo port\n1 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre M920Z\nPower Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 6950.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M920Z - I7 - 16GB DDR4 - 256GB SSD - 23.8 INCH - ALL IN ONE": "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-2-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-2-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-2-3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-2-4.webp"
        ],
        options: [],
        category: "Desktop PCs",
        status: "out"
    },

    {
        id: 149,
        handle: "new-lenovo-thinkcentre-m90a-gen-6-ultra-5-225-16gb-ddr5-512gb-nvme-23-8-inch-all-in-one",
        title: "NEW - LENOVO THINKCENTRE M90A GEN 6 - ULTRA 5 225 - 16GB DDR5 - 512GB NVME - 23.8 INCH - ALL IN ONE",
        description: "The Lenovo ThinkCentre M90a Gen 6 delivers a powerful and space-saving All-in-One desktop experience, perfect for modern offices and hybrid work setups. Featuring an Ultra 5 processor, 16GB of fast DDR5 memory, and a 512GB NVMe SSD, this system handles everyday tasks and multitasking with ease. Its 23.8-inch display provides clear visuals while keeping your desk clutter-free with its integrated design.\n\nSPECIFICATIONS:\nMAKE:\nLenovo\n\nMODEL:\nThinkCentre M90A Gen 6\n\nFORM FACTOR:\nAll-in-One PC\n\nCPU:\nIntel® Core™ Ultra 5 225\n\nRAM:\n16GB DDR5\n\nSSD:\n512GB NVMe\n\nGPU:\nIntel® Graphics\n\nDISPLAY:\n23.8 inch HD\n\nAUDIO:\nHD Audio\n\nNETWORKING:\nIntel® Wi-Fi 6 AX201 2x2 AX vPro®; Bluetooth® 5.3 or above\nEthernet LAN\n\nWEBCAM:\n5MP IR/RGB with Dual Array Microphone\n\nPORTS:\n2 x USB 3.2 Gen 1\n3 x USB 3.2 Gen 2\n1 x LAN Port\n1 x Type-C\nHeadphone & Microphone combo port\n1 x Display Port\n1 x HDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\n- Lenovo ThinkCentre M90a Gen 6\n- Power Cable\n- 1 x Wired Keyboard\n- 1 x Wired Mouse\n\nWARRANTY:\nLenovo 4 Year On-site End Date: 2030-12-12",
        price: 17950.00,
        images: {
            "NEW - LENOVO THINKCENTRE M90A GEN 6 - ULTRA 5 225 - 16GB DDR5 - 512GB NVME - 23.8 INCH - ALL IN ONE": "https://localtechza.co.za/images/Desktop%20PCs/new-lenovo-thinkcentre-m90a-gen-6-ultra-5-225-16gb-ddr5-512gb-nvme-23-8-inch-all-in-one-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/new-lenovo-thinkcentre-m90a-gen-6-ultra-5-225-16gb-ddr5-512gb-nvme-23-8-inch-all-in-one-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/new-lenovo-thinkcentre-m90a-gen-6-ultra-5-225-16gb-ddr5-512gb-nvme-23-8-inch-all-in-one-3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/new-lenovo-thinkcentre-m90a-gen-6-ultra-5-225-16gb-ddr5-512gb-nvme-23-8-inch-all-in-one-4.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/new-lenovo-thinkcentre-m90a-gen-6-ultra-5-225-16gb-ddr5-512gb-nvme-23-8-inch-all-in-one-5.webp"
        ],
        options: [],
        category: "Desktop PCs"
    },

    {
        id: 148,
        handle: "refurbished-dell-optiplex-5400-i7-12th-gen-16gb-ddr4-512gb-nvme-23-8-inch-all-in-one",
        title: "REFURBISHED - DELL OPTIPLEX 5400 - I7 12TH GEN - 16GB DDR4 - 512GB NVME - 23.8 INCH - ALL IN ONE",
        description: "Experience the sleek, space-saving design of this refurbished Dell OptiPlex 5400 All-in-One desktop PC. Perfect for home offices or professional workspaces, it delivers reliable Intel i7 performance with 16GB of DDR4 memory and a fast 512GB NVMe SSD for smooth multitasking. The integrated Intel UHD Graphics 770 ensures crisp visuals on the 23.8-inch FHD display, making it an ideal choice for everyday computing and office tasks.\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 5400\n\nFORM FACTOR:\nAll-in-One PC\n\nPROCESSOR:\nIntel® Core™ i7-12700\n\nPROCESSOR SPEED:\n2.10GHz\n\nPROCESSOR CORES – THREADS:\n12 Cores – 20 Threads\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n512GB NVMe Solid State Drive\n\nGRAPHICS:\nIntel® UHD Graphics 770\n\nDISPLAY:\n23.8''\n\nFHD\n\n16:9 Aspect Ratio\n\nAUDIO:\nRealtek ALC233\n\nOPTICAL DRIVE:\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n5 x USB 3.0\n\n1 x Type-C\n\n1 x HDMI\n\n1 x LAN Port\n\nHeadphone & Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell OptiPlex 5400 AIO\nPower Cable\nFREE Wired Mouse\nFREE Wired Keyboard\n\nWARRANTY:\n12 Months",
        price: 11950.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 5400 - I7 12TH GEN - 16GB DDR4 - 512GB NVME - 23.8 INCH - ALL IN ONE": "https://localtechza.co.za/images/Desktop%20PCs/refurbished-dell-optiplex-5400-i7-12th-gen-16gb-ddr4-512gb-nvme-23-8-inch-all-in-one-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-dell-optiplex-5400-i7-12th-gen-16gb-ddr4-512gb-nvme-23-8-inch-all-in-one-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-dell-optiplex-5400-i7-12th-gen-16gb-ddr4-512gb-nvme-23-8-inch-all-in-one-3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-dell-optiplex-5400-i7-12th-gen-16gb-ddr4-512gb-nvme-23-8-inch-all-in-one-4.webp"
        ],
        options: [],
        category: "Desktop PCs"
    },

    {
        id: 147,
        handle: "new-lenovo-thinkcentre-m90a-gen-6-ultra-7-265-16gb-ddr5-1tb-nvme-23-8-inch-all-in-one",
        title: "NEW - LENOVO THINKCENTRE M90A GEN 6 - ULTRA 7 265 - 16GB DDR5 - 1TB NVME - 23.8 INCH - ALL IN ONE",
        description: "The Lenovo ThinkCentre M90a Gen 6 brings powerful Ultra 7 processing and a spacious 23.8-inch display into a sleek all-in-one design, perfect for home offices or compact workspaces. With 16GB of fast DDR5 memory and a 1TB NVMe solid-state drive, this system delivers smooth multitasking and rapid load times for everyday tasks and media. Its integrated Intel graphics and comprehensive connectivity make it a versatile choice for both work and entertainment.\n\nSPECIFICATIONS:\nMAKE:\nLenovo\n\nMODEL:\nThinkCentre M90A Gen 6\n\nFORM FACTOR:\nAll-in-One PC\n\nCPU:\nIntel® Core™ Ultra 7 265\n\nRAM:\n16GB DDR5\n\nSSD:\n1TB NVMe Solid State Drive\n\nGPU:\nIntel® Graphics\n\nDISPLAY:\n23.8 inch HD\n\nAUDIO:\nHD Audio\n\nNETWORKING:\nIntel® Wi-Fi 6 AX201 2x2 AX vPro®; Bluetooth® 5.3 or above\nEthernet LAN\n\nWEBCAM:\n5MP IR/RGB with Dual Array Microphone\n\nPORTS:\n2 x USB 3.2 Gen 1\n3 x USB 3.2 Gen 2\n1 x LAN Port\n1 x Type-C\nHeadphone & Microphone combo port\n1 x Display Port\n1 x HDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\n- Lenovo ThinkCentre M90a Gen 6\n- Power Cable\n- 1 x Wired Keyboard\n- 1 x Wired Mouse\n\nWARRANTY:\nLenovo 3 Year On-site End Date: 2029-09-19",
        price: 20950.00,
        images: {
            "NEW - LENOVO THINKCENTRE M90A GEN 6 - ULTRA 7 265 - 16GB DDR5 - 1TB NVME - 23.8 INCH - ALL IN ONE": "https://localtechza.co.za/images/Desktop%20PCs/new-lenovo-thinkcentre-m90a-gen-6-ultra-7-265-16gb-ddr5-1tb-nvme-23-8-inch-all-in-one-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/new-lenovo-thinkcentre-m90a-gen-6-ultra-7-265-16gb-ddr5-1tb-nvme-23-8-inch-all-in-one-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/new-lenovo-thinkcentre-m90a-gen-6-ultra-7-265-16gb-ddr5-1tb-nvme-23-8-inch-all-in-one-3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/new-lenovo-thinkcentre-m90a-gen-6-ultra-7-265-16gb-ddr5-1tb-nvme-23-8-inch-all-in-one-4.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/new-lenovo-thinkcentre-m90a-gen-6-ultra-7-265-16gb-ddr5-1tb-nvme-23-8-inch-all-in-one-5.webp"
        ],
        options: [],
        category: "Desktop PCs"
    },

    {
        id: 146,
        handle: "refurbished-2-x-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one",
        title: "REFURBISHED - 2 X LENOVO THINKCENTRE M920Z - I7 - 16GB DDR4 - 256GB SSD - 23.8 INCH - ALL IN ONE",
        description: "Elevate your workspace with this powerful refurbished Lenovo ThinkCentre M920z All-in-One desktop. Perfect for home offices, small businesses, or corporate environments where space is at a premium, this system delivers the performance of a full tower in a sleek, integrated design. Featuring an Intel Core i7 processor, 16GB of DDR4 memory, and a 256GB SSD, it handles multitasking and daily applications with ease, while the 23.8-inch display provides crisp visuals for productivity and multimedia.\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre M920Z\n\nFORM FACTOR:\nAll-in-One PC\n\nPROCESSOR:\nIntel Core I7 8700\n\nPROCESSOR SPEED:\n3.20GHz\n\nPROCESSOR CORES – THREADS:\n6 Cores – 12 Threads\n\nMEMORY:\n16GB DDR4\n\nSTORAGE:\n256GB Solid State Drive\n\nGRAPHICS:\nIntel® UHD Graphics 630\n\nDISPLAY:\n23.8 inch HD\n16:9 Aspect Ratio\n\nAUDIO:\nHD Audio\n\nNETWORKING:\nEthernet LAN\nWi-Fi\n\nPORTS:\n6 x USB 3.0\n1 x LAN Port\nHeadphone & Microphone combo port\n1 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\n2 x Lenovo ThinkCentre M920Z\n2 x Power Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 12700.00,
        images: {
            "REFURBISHED - 2 X LENOVO THINKCENTRE M920Z - I7 - 16GB DDR4 - 256GB SSD - 23.8 INCH - ALL IN ONE": "https://localtechza.co.za/images/Desktop%20PCs/refurbished-2-x-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-2-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-2-x-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-2-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-2-x-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-2-3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-2-x-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-2-4.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-2-x-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-2-5.webp"
        ],
        options: [],
        category: "Desktop PCs"
    },

    {
        id: 145,
        handle: "refurbished-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one",
        title: "REFURBISHED - LENOVO THINKCENTRE M920Z - I7 - 16GB DDR4 - 256GB SSD - 23.8 INCH - ALL IN ONE",
        description: "The Lenovo ThinkCentre M920z All‑in‑One desktop delivers reliable business performance in a space‑saving design, making it ideal for offices, home workspaces and everyday computing tasks. Powered by a capable processor and equipped with fast SSD storage, this system provides smooth multitasking and quick boot times. Its integrated display and comprehensive port selection offer a clean, clutter‑free setup suitable for any environment.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre M920Z\n\nFORM FACTOR:\nAll-in-One PC\n\nCPU:\nIntel Core I7 9700\n\nGPU:\nIntel® UHD Graphics 630\n\nRAM:\n16GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nDISPLAY:\n23.8 inch HD\n16:9 Aspect Ratio\n\nAUDIO:\nHD Audio\n\nNETWORKING:\nEthernet LAN\nWi-Fi\n\nPORTS:\n6 x USB 3.0\n1 x LAN Port\nHeadphone & Microphone combo port\n1 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre M920Z\nPower Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY: 12 Months",
        price: 7250.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M920Z - I7 - 16GB DDR4 - 256GB SSD - 23.8 INCH - ALL IN ONE": "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-2.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-3.webp",
            "https://localtechza.co.za/images/Desktop%20PCs/refurbished-lenovo-thinkcentre-m920z-i7-16gb-ddr4-256gb-ssd-23-8-inch-all-in-one-4.webp"
        ],
        options: [],
        category: "Desktop PCs"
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
        category: "Laptops",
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
        category: "Desktop PCs",
        status: "out"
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
        id: 220,
        handle: "refurbished-hp-probook-440-g9-i7-12th-gen-16gb-ddr4-512gb-nvme-14-inch-laptop",
        title: "REFURBISHED - HP PROBOOK 440 G9 - I7 12TH GEN - 16GB DDR4 - 512GB NVME - 14 INCH - LAPTOP",
        description: "The refurbished HP ProBook 440 G9 delivers a powerful blend of portability and performance, making it an excellent choice for professionals and students alike. Powered by an Intel Core i7 12th generation processor and paired with 16GB of DDR4 memory, this laptop handles everyday tasks and multitasking with ease. Its compact 14-inch form factor and solid-state storage ensure a responsive and mobile computing experience.\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nProBook 440 G9\n\nCPU:\nIntel® Core™ i7 1255U\n\nRAM:\n16GB DDR4\n\nSSD:\n512GB NVMe\n\nGPU:\nIntel® UHD Graphics for 12th Gen\n\nDISPLAY:\n14\" FHD\nLED-backlit\n\nPORTS:\n2 x USB 3.0\n1 x Headphone / Microphone Combo Jack\n1 x Type-C\n1 x LAN Port\nDC-in jack\nHDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP ProBook 440 G9\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 10950.00,
        images: {
            "REFURBISHED - HP PROBOOK 440 G9 - I7 12TH GEN - 16GB DDR4 - 512GB NVME - 14 INCH - LAPTOP": "https://localtechza.co.za/images/Laptops/refurbished-hp-probook-440-g9-i7-12th-gen-16gb-ddr4-512gb-nvme-14-inch-laptop-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/refurbished-hp-probook-440-g9-i7-12th-gen-16gb-ddr4-512gb-nvme-14-inch-laptop-2.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-hp-probook-440-g9-i7-12th-gen-16gb-ddr4-512gb-nvme-14-inch-laptop-3.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-hp-probook-440-g9-i7-12th-gen-16gb-ddr4-512gb-nvme-14-inch-laptop-4.webp"
        ],
        options: [],
        category: "Laptops"
    },

    {
        id: 165,
        handle: "refurbished-2-x-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation",
        title: "REFURBISHED - 2 X DELL PRECISION 7760 - I7 11TH GEN - 64GB DDR4 - 1TB NVME - NVIDIA RTX A4000 - 17.3 INCH - LAPTOP - AUTOCAD WORKSTATION",
        description: "The Dell Precision 7760 stands out as a powerful 17.3-inch workstation designed for demanding engineering and design workloads. With its Intel i7 processor and professional NVIDIA RTX graphics, this refurbished laptop delivers the sustained performance needed for AutoCAD, 3D rendering, and complex simulation tasks. It is an ideal choice for professionals seeking a capable mobile workstation that balances performance and reliability.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nPrecision 7760\n\nPROCESSOR:\nIntel Core i7-11850H\n\nPROCESSOR SPEED:\n2.50GHz Base Frequency\n4.80GHz Max Turbo Frequency\n\nPROCESSOR CORES - THREADS:\n8 Cores\n16 Threads\n\nMEMORY:\n64GB DDR4\n\nSTORAGE:\n1TB SSD\n\nGRAPHICS:\nNvidia RTX A4000\n\nMemory Size:\n8GB\n\nMemory Type:\nGDDR6\n\nMemory Bus:\n256 bit\n\nBandwidth:\n384.06 GB/s\n\nCUDA Cores:\n5120\n\nIntel UHD Graphics for 11th Gen Processors\n\nDISPLAY:\n17.3 inch FHD\n\nLED-backlit\n\n16:9 Aspect Ratio\n\nResolution 1920 x 1080\n\nOPTICAL DRIVE:\n\nAUDIO:\nRealtek ALC3204\n\nWaves\n\nWEBCAM:\nYes\n\nNETWORKING:\nBluetooth 5.2\n\nWi-Fi 6\n\nPORTS:\n3 x USB 3.2\n\n2 x Type-C\n\n1 x HDMI 2.1\n\n1 x Headphone/Microphone combo port\n\nDC-in jack\n\n1 x LAN Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\n2 x Dell Precision 7760\n\n2 x Charger & Power Cable\n\nWARRANTY:\n12 Month",
        price: 38900.00,
        images: {
            "REFURBISHED - 2 X DELL PRECISION 7760 - I7 11TH GEN - 64GB DDR4 - 1TB NVME - NVIDIA RTX A4000 - 17.3 INCH - LAPTOP - AUTOCAD WORKSTATION": "https://localtechza.co.za/images/Laptops/refurbished-2-x-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/refurbished-2-x-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-2.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-2-x-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-3.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-2-x-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-4.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-2-x-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-5.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-2-x-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-6.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-2-x-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-7.webp"
        ],
        options: [],
        category: "Laptops"
    },

    {
        id: 164,
        handle: "refurbished-hp-zbook-firefly-14-g9-i7-16gb-ddr5-512gb-nvme-nvidia-t550-14-inch-touch-screen-autocad-workstation-laptop",
        title: "REFURBISHED - HP ZBOOK FIREFLY 14 G9 - i7 - 16GB DDR5 - 512GB NVME - NVIDIA T550 - 14 INCH - TOUCH SCREEN - AUTOCAD WORKSTATION - LAPTOP",
        description: "The HP ZBook Firefly 14 G9 delivers professional-grade power in a sleek, portable chassis, making it the ideal refurbished laptop for architects, engineers and creative professionals who need reliable performance on the go. With a fast Intel i7 processor, 16GB of DDR5 memory and a speedy 512GB NVMe SSD, this workstation handles demanding CAD tasks and multitasking with ease, while the dedicated NVIDIA T550 graphics ensure smooth visuals on its vibrant 14-inch touch screen display.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nMAKE:\nHP\n\nMODEL:\nZbook Firefly 14 G9\n\nCPU:\nIntel® Core™ I7 1255U\n\nRAM:\n16GB DDR5\n\nSSD:\n512GB NVME Solid-State Drive\n\nGPU:\nNVIDIA T550\n\n- 4 GB GDDR6 on a 64-bit memory bus\n- CUDA / Shading Cores: 1,024\n\nIntel® Iris® Xe Graphics eligible\n\nDISPLAY:\n14\" FHD\n\nTouch Screen\n\nLED-backlit\n\n16:9 Aspect Ratio\n\nOPTICAL DRIVE:\n\nAUDIO:\nBang & Olufsen\n\nWEBCAM:\nYes\n\nNETWORKING:\nBluetooth\n\nWi-Fi\n\nPORTS:\n2 x USB 3.2\n\n1 x HDMI\n\n2 x Type-C\n\n1 x Headphone/Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP ZBOOK FIREFLY 14 G9\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 15950.00,
        images: {
            "REFURBISHED - HP ZBOOK FIREFLY 14 G9 - i7 - 16GB DDR5 - 512GB NVME - NVIDIA T550 - 14 INCH - TOUCH SCREEN - AUTOCAD WORKSTATION - LAPTOP": "https://localtechza.co.za/images/Laptops/refurbished-hp-zbook-firefly-14-g9-i7-16gb-ddr5-512gb-nvme-nvidia-t550-14-inch-touch-screen-autocad-workstation-laptop-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/refurbished-hp-zbook-firefly-14-g9-i7-16gb-ddr5-512gb-nvme-nvidia-t550-14-inch-touch-screen-autocad-workstation-laptop-2.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-hp-zbook-firefly-14-g9-i7-16gb-ddr5-512gb-nvme-nvidia-t550-14-inch-touch-screen-autocad-workstation-laptop-3.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-hp-zbook-firefly-14-g9-i7-16gb-ddr5-512gb-nvme-nvidia-t550-14-inch-touch-screen-autocad-workstation-laptop-4.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-hp-zbook-firefly-14-g9-i7-16gb-ddr5-512gb-nvme-nvidia-t550-14-inch-touch-screen-autocad-workstation-laptop-5.webp"
        ],
        options: [],
        category: "Laptops"
    },

    {
        id: 163,
        handle: "refurbished-dell-precision-5560-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a2000-15-6inch-laptop-autocad-workstation",
        title: "REFURBISHED - DELL PRECISION 5560 - I7 11TH GEN - 64GB DDR4 - 1TB NVME - NVIDIA RTX A2000 - 15.6INCH - LAPTOP - AUTOCAD WORKSTATION",
        description: "The Dell Precision 5560 is a high-performance mobile workstation built for professionals who need serious computing power in a portable design. With a powerful Intel Core i7 processor, 64GB of fast DDR4 memory and a spacious 1TB NVMe SSD, this refurbished laptop handles demanding tasks like CAD design and 3D rendering with ease. The dedicated NVIDIA RTX A2000 graphics card ensures smooth visual performance for design and engineering workloads.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nPrecision 5560\n\nPROCESSOR:\nIntel® Core™ I7-11850H\n\nPROCESSOR SPEED:\n2.50GHz\n\nPROCESSOR CORES - THREADS:\n8 Cores - 16 Threads\n\nMEMORY:\n64GB DDR4\n\nSTORAGE:\n1TB NVMe Solid-State Drive\n\nGRAPHICS:\nNVIDIA RTX A2000\n\nGPU Memory - 4GB\nGPU Type – GDDR6\nCUDA Cores - 2560\nMemory interface – 128-bit\n\nIntel® UHD Graphics\n\nDISPLAY:\n15.6\" Full HD\nLED-backlit\n16:10 Aspect Ratio\n\nOPTICAL DRIVE:\n\nAUDIO:\nHD Audio\nWaves\n\nWEBCAM: HD\n\nNETWORKING:\nBluetooth\nWi-Fi 5 (802.11ac)\n\nPORTS:\n2 x Type-C\n1 x Type-C Charging port\n1 x Headphone/Microphone combo port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Precision 5560\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 16950.00,
        images: {
            "REFURBISHED - DELL PRECISION 5560 - I7 11TH GEN - 64GB DDR4 - 1TB NVME - NVIDIA RTX A2000 - 15.6INCH - LAPTOP - AUTOCAD WORKSTATION": "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5560-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a2000-15-6inch-laptop-autocad-workstation-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5560-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a2000-15-6inch-laptop-autocad-workstation-2.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5560-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a2000-15-6inch-laptop-autocad-workstation-3.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5560-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a2000-15-6inch-laptop-autocad-workstation-4.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5560-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a2000-15-6inch-laptop-autocad-workstation-5.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5560-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a2000-15-6inch-laptop-autocad-workstation-6.webp"
        ],
        options: [],
        category: "Laptops",
        status: "out"
    },

    {
        id: 162,
        handle: "refurbished-dell-precision-5570-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a1000-15-6inch-laptop-autocad-workstation-c-grade-2",
        title: "REFURBISHED - DELL PRECISION 5570 - I7 12TH GEN - 64GB DDR5 - 1TB NVME - NVIDIA RTX A1000 - 15.6INCH - LAPTOP - AUTOCAD WORKSTATION - C-GRADE",
        description: "The Dell Precision 5570 is a refurbished workstation laptop built for professionals who need serious processing power on the go. With an Intel Core i7 12th generation CPU, 64GB of DDR5 memory and a 1TB NVMe SSD, this machine handles heavy multitasking and large datasets with ease. The dedicated NVIDIA RTX A1000 graphics make it capable of running demanding design software like AutoCAD smoothly in a portable 15.6 inch chassis.\n\nREFURBISHED GRADE: C-Grade - With slight cosmetic damage, in full working order (Please see attached picture)\n\nSPECIFICATIONS:\nMAKE:\nDell\nMODEL:\nPrecision 5570\nCPU:\nIntel® Core™ I7-12800H\nRAM:\n64GB DDR5\nSSD:\n1TB NVMe Solid-State Drive\nGPU:\nNVIDIA RTX A1000\nGPU Memory:\n4GB\nGPU Type:\nGDDR6\nCUDA Cores:\n2048\nMemory interface:\n128-bit\nIntel® Iris® Xe Graphics\nDISPLAY:\n15.6\" Full HD\nLED-backlit\n16:10 Aspect Ratio\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nBOX CONTENTS:\nWhat's in the box?\nDell Precision 5570\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 15950.00,
        images: {
            "REFURBISHED - DELL PRECISION 5570 - I7 12TH GEN - 64GB DDR5 - 1TB NVME - NVIDIA RTX A1000 - 15.6INCH - LAPTOP - AUTOCAD WORKSTATION - C-GRADE": "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5570-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a1000-15-6inch-laptop-autocad-workstation-c-grade-2-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5570-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a1000-15-6inch-laptop-autocad-workstation-c-grade-2-2.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5570-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a1000-15-6inch-laptop-autocad-workstation-c-grade-2-3.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5570-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a1000-15-6inch-laptop-autocad-workstation-c-grade-2-4.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5570-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a1000-15-6inch-laptop-autocad-workstation-c-grade-2-5.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5570-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a1000-15-6inch-laptop-autocad-workstation-c-grade-2-6.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5570-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a1000-15-6inch-laptop-autocad-workstation-c-grade-2-7.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-5570-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a1000-15-6inch-laptop-autocad-workstation-c-grade-2-8.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 161,
        handle: "refurbished-dell-precision-7770-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a4500-17-3-inch-laptop-autocad-workstation-b-grade",
        title: "REFURBISHED - DELL PRECISION 7770 - I7 12TH GEN - 64GB DDR5 - 1TB NVME - NVIDIA RTX A4500 - 17.3 INCH - LAPTOP - AUTOCAD WORKSTATION - B-GRADE",
        description: "The Dell Precision 7770 mobile workstation delivers professional-grade performance in a portable 17.3-inch chassis. Powered by an Intel Core i7 12th generation processor and 64GB of DDR5 memory, this refurbished laptop is built for demanding workloads such as AutoCAD, 3D rendering, and AI tasks. The NVIDIA RTX A4500 graphics card ensures smooth handling of complex visual projects, while the 1TB NVMe solid-state drive provides fast data access and boot times.\n\nREFURBISHED GRADE: B-GRADE Battery health good (Battery wear 50%)\n\nSPECIFICATIONS:\nMAKE:\nDell\n\nPROCESSOR:\nIntel Core i7-12850HX\n\nPROCESSOR SPEED:\n2.10GHz Base Frequency\n4.80GHz Max Turbo Frequency\n\nPROCESSOR CORES - THREADS:\n16 Cores\n24 Threads\n\nMEMORY:\n64GB DDR5\n\nSTORAGE:\n1TB NVMe Solid-State Drive\n\nGRAPHICS:\nNVIDIA RTX A4500\n\n- Memory Size: 16GB\n- Memory Type: GDDR6\n- Memory Bus: 256 bit\n- Bandwidth: 512.0 GB/s\n- Base Clock: 930 MHz\n- Boost Clock: 1500 MHz\n- Memory Clock: 2000 MHz 16 Gbps effective\n- CUDA: 5888\n\nIntel UHD Graphics for 12th Gen Intel Processors\n\nDISPLAY:\n17.3 Inch FHD\nLED-backlit\n16:9 Aspect Ratio\n\nOPTICAL DRIVE:\n\nAUDIO:\nRealtek ALC3204\nWaves\n\nWEBCAM:\nFull HD (30 fps Video)\n\nNETWORKING:\nBluetooth\nWi-Fi\n\nPORTS:\n2 x USB 3.2\n2 x Type-C\n1 x HDMI\n1 x Headphone/Microphone combo port\nDC-in jack\nLAN Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Precision 7770\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 22950.00,
        images: {
            "REFURBISHED - DELL PRECISION 7770 - I7 12TH GEN - 64GB DDR5 - 1TB NVME - NVIDIA RTX A4500 - 17.3 INCH - LAPTOP - AUTOCAD WORKSTATION - B-GRADE": "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-7770-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a4500-17-3-inch-laptop-autocad-workstation-b-grade-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-7770-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a4500-17-3-inch-laptop-autocad-workstation-b-grade-2.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-7770-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a4500-17-3-inch-laptop-autocad-workstation-b-grade-3.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-7770-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a4500-17-3-inch-laptop-autocad-workstation-b-grade-4.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-7770-i7-12th-gen-64gb-ddr5-1tb-nvme-nvidia-rtx-a4500-17-3-inch-laptop-autocad-workstation-b-grade-5.webp"
        ],
        options: [],
        category: "Laptops",
        status: "draft"
    },

    {
        id: 160,
        handle: "refurbished-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation",
        title: "REFURBISHED - DELL PRECISION 7760 - I7 11TH GEN - 64GB DDR4 - 1TB NVME - NVIDIA RTX A4000 - 17.3 INCH - LAPTOP - AUTOCAD WORKSTATION",
        description: "The Dell Precision 7760 is a powerful refurbished workstation laptop built for demanding professional workloads. Featuring an Intel Core i7 11th generation processor and 64GB of DDR4 memory, this machine delivers the sustained performance needed for CAD, 3D rendering, and simulation tasks. The dedicated NVIDIA RTX A4000 graphics with 8GB of GDDR6 memory ensures smooth visualisation and computation, while the 1TB NVMe solid-state drive provides fast storage access. Its 17.3-inch FHD display makes it an ideal autocad workstation for engineers and designers who require a large, high-resolution canvas.\n\nSPECIFICATIONS:\nMAKE:\nDell\n\nMODEL:\nPrecision 7760\n\nCPU:\nIntel Core i7-11850H\n\nRAM:\n64GB DDR4\n\nSSD:\n1TB NVMe\n\nGPU:\nNvidia RTX A4000\n\nGPU Memory:\n8GB GDDR6\n\nDisplay:\n17.3 inch FHD\n\nResolution:\n1920 x 1080\n\nAspect Ratio:\n16:9\n\nBase Frequency:\n2.50GHz\n\nMax Turbo Frequency:\n4.80GHz\n\nCores:\n8\n\nThreads:\n16\n\nSmart Cache:\n24 MB\n\nOptical Drive:\n\nAudio:\nRealtek ALC3204\n\nWaves\n\nWebcam:\nYes\n\nNetworking:\nBluetooth 5.2\n\nWi-Fi 6\n\nPorts:\nUSB 3.2 (3x)\nType-C (2x)\nHDMI 2.1\nHeadphone/Microphone combo port\nDC-in jack\nLAN Port\n\nOperating System:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell Precision 7760\nCharger & Power Cable\n\nWARRANTY:\n12 Month",
        price: 20950.00,
        images: {
            "REFURBISHED - DELL PRECISION 7760 - I7 11TH GEN - 64GB DDR4 - 1TB NVME - NVIDIA RTX A4000 - 17.3 INCH - LAPTOP - AUTOCAD WORKSTATION": "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-2.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-3.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-4.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-5.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-7760-i7-11th-gen-64gb-ddr4-1tb-nvme-nvidia-rtx-a4000-17-3-inch-laptop-autocad-workstation-6.webp"
        ],
        options: [],
        category: "Laptops"
    },

    {
        id: 159,
        handle: "refurbished-dell-precision-3561-i7-16gb-ddr4-512gb-nvme-nvidia-t1200-15-6-inch-laptop-autocad-workstation",
        title: "REFURBISHED - DELL PRECISION 3561 - i7 - 16GB DDR4 - 512GB NVME - NVIDIA T1200 - 15.6 INCH - LAPTOP - AUTOCAD WORKSTATION",
        description: "Elevate your professional workflow with the refurbished Dell Precision 3561 laptop workstation. This powerful mobile workstation combines workstation-class performance with the portability needed for on-the-go computing. Perfect for engineers, architects, designers, and content creators, it delivers reliable processing power for demanding applications and complex workloads. Featuring an Intel Core i7 processor, 16GB of DDR4 memory, and a 512GB NVMe SSD, this machine is ready to handle intensive tasks with ease.\n\n- Memory Interface: 128-bit\n- Memory Bandwidth: 160.03GB/s\n- Dedicated video Memory: 4GB GDDR6\n- CUDA Cores: 1024\n\nIntel® UHD Graphics for 11th Gen\n\nDISPLAY:\n- 15.6\" HD\n- LED-backlit\n- 16:9 Aspect Ratio\n\nOPTICAL DRIVE:\n\nAUDIO:\nYes\n\nWEBCAM:\nYes\n\nNETWORKING:\n- Bluetooth\n- Wi-Fi\n\nPORTS:\n- 2 x USB 3.1\n- 1 x HDMI\n- 1 x Headphone/Microphone combo port\n- 2 x Type-C\n- LAN Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\n- Dell Precision 3561\n- Charger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 13950.00,
        images: {
            "REFURBISHED - DELL PRECISION 3561 - i7 - 16GB DDR4 - 512GB NVME - NVIDIA T1200 - 15.6 INCH - LAPTOP - AUTOCAD WORKSTATION": "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-3561-i7-16gb-ddr4-512gb-nvme-nvidia-t1200-15-6-inch-laptop-autocad-workstation-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-3561-i7-16gb-ddr4-512gb-nvme-nvidia-t1200-15-6-inch-laptop-autocad-workstation-2.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-3561-i7-16gb-ddr4-512gb-nvme-nvidia-t1200-15-6-inch-laptop-autocad-workstation-3.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-3561-i7-16gb-ddr4-512gb-nvme-nvidia-t1200-15-6-inch-laptop-autocad-workstation-4.webp",
            "https://localtechza.co.za/images/Laptops/refurbished-dell-precision-3561-i7-16gb-ddr4-512gb-nvme-nvidia-t1200-15-6-inch-laptop-autocad-workstation-5.webp"
        ],
        options: [],
        category: "Laptops"
    },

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
        category: "Laptops",
        status: "out"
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

    
    
    
    
    
    
    
    
    
    
    

    // =====================
    // Mini PCs
    // =====================
    {
        id: 221,
        handle: "refurbished-dell-optiplex-5000-mini-pc-i5-12th-gen-16gb-ddr4-256gb-nvme-wifi-computer",
        title: "REFURBISHED - DELL OPTIPLEX 5000 MINI PC - I5 12TH GEN - 16GB DDR4 - 256GB NVME - WIFI - COMPUTER",
        description: "Elevate your home or office setup with the powerful yet compact Dell OptiPlex 5000 Mini PC. This refurbished desktop computer packs a 12th generation Intel Core i5 processor and 16GB of DDR4 memory, delivering smooth multitasking and responsive performance for everyday computing tasks. With fast 256GB NVMe storage and built-in Wi-Fi connectivity, it provides a reliable and space‑saving solution for users seeking efficiency and speed in a small footprint.\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 5000\n\nFORM FACTOR:\nMini PC\n\nCPU:\nIntel® Core™ i5-12500T\n\nRAM:\n16GB DDR4\n\nSSD:\n256GB NVMe Solid State Drive\n\nGPU:\nIntel® UHD Graphics 770\n\nDISPLAY:\nNo Monitor\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nNETWORKING:\nEthernet LAN\nWi-Fi\n\nPORTS:\nUSB 3.0 (4)\nType-C (1)\nHeadphone/Microphone combo port\nLAN Port (1)\nDisplayPorts (1)\nHDMI (1)\n\nWhat's in the box?\nDell OptiPlex 5000 Mini PC\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 8500.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 5000 MINI PC - I5 12TH GEN - 16GB DDR4 - 256GB NVME - WIFI - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-5000-mini-pc-i5-12th-gen-16gb-ddr4-256gb-nvme-wifi-computer-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-5000-mini-pc-i5-12th-gen-16gb-ddr4-256gb-nvme-wifi-computer-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-5000-mini-pc-i5-12th-gen-16gb-ddr4-256gb-nvme-wifi-computer-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-5000-mini-pc-i5-12th-gen-16gb-ddr4-256gb-nvme-wifi-computer-4.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 219,
        handle: "refurbished-lenovo-thinkcentre-m70c-sff-intel-core-i3-10th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - LENOVO THINKCENTRE M70C SFF - INTEL CORE I3 10TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The refurbished Lenovo ThinkCentre M70c Small Form Factor desktop delivers efficient everyday computing for home offices and professional environments. Powered by an Intel Core i3 10th Gen processor with 8GB DDR4 memory and a 256GB SSD, it offers reliable performance and flexible connectivity in a compact chassis that fits any workspace.\n\nSPECIFICATIONS:\nMAKE:\nLenovo\n\nMODEL:\nThinkCentre M70c\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel Core i3-10100\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nIntel UHD Graphics 630\n\nNETWORKING:\nEthernet LAN\n\n10/100/1000Base-T(X)\n\nPORTS:\nUSB 2.0\nUSB 3.0\nLAN Port\nHeadphone/Microphone combo port\nDisplay Port\nVGA\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre M70c\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 6500.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M70C SFF - INTEL CORE I3 10TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m70c-sff-i3-10th-gen-8gb-ddr4-256gb-ssd-computer-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m70c-sff-i3-10th-gen-8gb-ddr4-256gb-ssd-computer-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m70c-sff-i3-10th-gen-8gb-ddr4-256gb-ssd-computer-3.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    
    {
        id: 218,
        handle: "refurbished-lenovo-thinkcentre-m70s-sff-i5-10th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - LENOVO THINKCENTRE M70S SFF - I5 10TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "Experience reliable everyday performance with this refurbished Lenovo ThinkCentre M70S SFF desktop. Powered by a 10th generation Intel Core i5 processor and paired with 8GB of DDR4 memory and a 256GB solid state drive, this compact business PC delivers efficient multitasking in a space-saving Small Form Factor chassis. Perfect for home offices and professional environments, it offers flexible connectivity and upgrade options to suit your computing needs.\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre M70S\n\nFORM FACTOR:\nSmall Form Factor\n\nPROCESSOR:\nIntel® Core™ i5-10500\n\n12 MB Intel® Smart Cache\n\nPROCESSOR SPEED:\nBase Frequency: 3.10GHz\n\nMax Turbo Frequency: 4.50GHz\n\nPROCESSOR CORES – THREADS:\n6 Cores\n12 Threads\n\nMEMORY:\n8GB DDR4\n\nSTORAGE:\n256GB Solid State Drive\n\nGRAPHICS:\nIntel® UHD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nNETWORKING:\nEthernet LAN\n10/100/1000Base-T(X)\n\nPORTS:\n2 x USB 2.0\n4 x USB 3.0\n1 x LAN Port\n1 x Headphone/Microphone combo port\n1 x Display Port\n1 x HDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nLenovo ThinkCentre M70S\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 7250.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M70S SFF - I5 10TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m70s-sff-i5-10th-gen-8gb-ddr4-256gb-ssd-computer-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m70s-sff-i5-10th-gen-8gb-ddr4-256gb-ssd-computer-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m70s-sff-i5-10th-gen-8gb-ddr4-256gb-ssd-computer-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m70s-sff-i5-10th-gen-8gb-ddr4-256gb-ssd-computer-4.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 217,
        handle: "refurbished-dell-optiplex-7070-sff-i7-9th-gen-16gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - DELL OPTIPLEX 7070 SFF - I7 9TH GEN - 16GB DDR4 - 256GB SSD - COMPUTER",
        description: "The refurbished Dell OptiPlex 7070 Small Form Factor desktop delivers solid performance for office tasks and everyday computing. Powered by an Intel Core i7 9th generation processor with 16GB of DDR4 memory and a 256GB solid-state drive, this PC offers responsive multitasking and fast boot times in a compact SFF chassis that fits neatly into any workspace.\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 7070\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i7-9700\n\nRAM:\n16GB DDR4\n\nSSD:\n256GB Solid-State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nPORTS:\n4 x USB 2.0\n4 x USB 3.0\nHeadphone/Microphone combo port\n1 x LAN Port\n1 x HDMI 1.4\n1 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nDell OptiPlex 7070 SFF\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 7250.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 7070 SFF - I7 9TH GEN - 16GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-7070-sff-i7-9th-gen-16gb-ddr4-256gb-ssd-computer-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-7070-sff-i7-9th-gen-16gb-ddr4-256gb-ssd-computer-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-7070-sff-i7-9th-gen-16gb-ddr4-256gb-ssd-computer-3.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 181,
        handle: "refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-computer",
        title: "REFURBISHED - MECER JUPITER H610 MINI PC - I3 12TH GEN - 8GB DDR4 - 128GB SSD - COMPUTER",
        description: "The Mecer Jupiter H610 Mini PC delivers reliable performance and space-saving design for home and office use. This refurbished desktop PC features an Intel Core i3-12100 processor, 8GB DDR4 memory, and a 128GB SSD, providing a responsive computing experience in a compact form factor.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nMecer\n\nMODEL:\nJupiter H610\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nIntel® Core™ i3-12100\n\nPROCESSOR SPEED:\n3.30GHz\n\nPROCESSOR CORES – THREADS:\n4 Cores – 8 Threads\n\nMEMORY:\n8GB DDR4\n\nSTORAGE:\n128GB Solid State Drive\n\nGRAPHICS:\nIntel® UHD Graphics 730\n\nOPTICAL DRIVE:\n\nNETWORKING:\nEthernet LAN\nWi-Fi\n\nPORTS:\nUSB 3.0 x 4\nUSB 2.0 x 2\nType-C x 2\nHeadphone/Microphone\nLAN Port\nDisplay Port x 2\nHDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nMecer Jupiter H610\nCharger & Power Cable\n\nWARRANTY:\n12 Months",
        price: 4950.00,
        images: {
            "REFURBISHED - MECER JUPITER H610 MINI PC - I3 12TH GEN - 8GB DDR4 - 128GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-computer-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-computer-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-computer-3.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 180,
        handle: "refurbished-hp-prodesk-400-g7-sff-i7-10th-gen-16gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP PRODESK 400 G7 SFF - I7 10TH GEN - 16GB DDR4 - 256GB SSD - COMPUTER",
        description: "Experience reliable performance with this refurbished HP ProDesk 400 G7 SFF desktop PC. Powered by an Intel Core i7 10th generation processor and paired with 16GB of DDR4 memory, it delivers smooth multitasking for home or office use. The 256GB solid-state drive ensures fast boot times and quick access to your files, while the compact Small Form Factor design saves valuable desk space.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nProDesk 400 G7\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-10700T\n\nRAM:\n16GB DDR4\n\nSSD:\n256GB Solid-State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\nUSB 2.0 x 4\nUSB 3.0 x 4\nHeadphone/Microphone combo port\nVGA\nLAN Port\nDisplayPorts\n\nWARRANTY:\n12 Months\n\nWhat's in the box?\nHP ProDesk 400 G7\nPower Cable",
        price: 7950.00,
        images: {
            "REFURBISHED - HP PRODESK 400 G7 SFF - I7 10TH GEN - 16GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-400-g7-sff-i7-10th-gen-16gb-ddr4-256gb-ssd-computer-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-400-g7-sff-i7-10th-gen-16gb-ddr4-256gb-ssd-computer-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-400-g7-sff-i7-10th-gen-16gb-ddr4-256gb-ssd-computer-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-400-g7-sff-i7-10th-gen-16gb-ddr4-256gb-ssd-computer-4.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 179,
        handle: "refurbished-dell-optiplex-7020-sff-i5-14th-gen-16gb-ddr5-512gb-nvme-24inch-dell-se2416h-lcd-computer-set",
        title: "REFURBISHED - DELL OPTIPLEX 7020 SFF - I5 14TH GEN - 16GB DDR5 - 512GB NVME - 24INCH - DELL - SE2416H - LCD - COMPUTER SET",
        description: "The Dell OptiPlex 7020 SFF delivers a powerful and reliable computing experience for home offices and small businesses. This compact desktop combines a high-performance Intel Core i5 processor with fast 16GB DDR5 memory and a 512GB NVMe SSD, ensuring smooth multitasking and quick boot times. Paired with a 24-inch Full HD IPS display, it provides crisp visuals and vibrant colours, making it an ideal all-in-one solution for productivity and everyday use.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nDell\n\nMODEL:\nOptiPlex 7020\n\nFORM FACTOR:\nSmall Form Factor\n\nPROCESSOR:\nIntel® Core™ i5 14500\n\nBASE FREQUENCY:\n2.50 GHz\n\nMAX TURBO FREQUENCY:\n5.00 GHz\n\nPERFORMANCE-CORE FREQUENCY:\n\nPROCESSOR CORES – THREADS:\n14 Cores\n20 Threads\n\nRAM:\n16GB DDR5\n\nSSD:\n512GB NVMe Solid State Drive\n\nGPU:\nIntel® UHD Graphics 770\n\nOPTICAL DRIVE:\n\nNETWORKING:\nEthernet LAN\nWi-Fi\n\nPORTS:\nUSB 3.0 (4)\nUSB 2.0 (2)\nHeadphone/Microphone combo port\nLAN Port\nType-C\nDisplayPort\nHDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY SPECIFICATIONS:\nDell SE2416H\n\nScreen Size:\n24 Inches\n\nResolution:\n1920 x 1080\n\nImage Contrast Ratio:\n1000:1\n\nImage Brightness:\n250 cd/m²\n\nResponse Time:\n6 ms\n\nColor Support:\n16.7 Million Colors\n\nHDMI Connectors:\n1\n\nVGA Connectors:\n1\n\nWhat's in the box?\nDell OptiPlex 7020 SFF\nDual Power Cable OR 2 X Single Power Cables\n24 Inch Screen\nDisplay cable\nFREE Wired Keyboard\nFREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 14950.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 7020 SFF - I5 14TH GEN - 16GB DDR5 - 512GB NVME - 24INCH - DELL - SE2416H - LCD - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-7020-sff-i5-14th-gen-16gb-ddr5-512gb-nvme-24inch-dell-se2416h-lcd-computer-set-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-7020-sff-i5-14th-gen-16gb-ddr5-512gb-nvme-24inch-dell-se2416h-lcd-computer-set-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-7020-sff-i5-14th-gen-16gb-ddr5-512gb-nvme-24inch-dell-se2416h-lcd-computer-set-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-7020-sff-i5-14th-gen-16gb-ddr5-512gb-nvme-24inch-dell-se2416h-lcd-computer-set-4.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-7020-sff-i5-14th-gen-16gb-ddr5-512gb-nvme-24inch-dell-se2416h-lcd-computer-set-5.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-7020-sff-i5-14th-gen-16gb-ddr5-512gb-nvme-24inch-dell-se2416h-lcd-computer-set-6.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 178,
        handle: "refurbished-hp-prodesk-400-g5-sff-i5-8gb-ddr4-240gb-ssd-19inch-hp-lcd-computer-set",
        title: "REFURBISHED - HP PRODESK 400 G5 SFF - i5 - 8GB DDR4 - 240GB SSD - 19INCH - HP - LCD - COMPUTER SET",
        description: "The HP ProDesk 400 G5 SFF delivers a reliable and compact desktop experience perfect for home offices or professional workspaces. This refurbished system combines an Intel Core i5 processor with 8GB of DDR4 memory and a 240GB solid-state drive, offering responsive performance and fast boot times. The inclusion of a 19-inch LCD monitor completes the set, providing a space-efficient setup for everyday computing tasks.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nProDesk 400 G5\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-8400T\n\nRAM:\n8GB DDR4\n\nSSD:\n240GB Solid State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nCONNECTIVITY:\nEthernet LAN\n\nPORTS:\n4 x USB 2.0\n6 x USB 3.2\n1 x Headphone/Microphone combo port\n1 x LAN Port\n1 x DisplayPorts\n1 x Type-C\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY:\nHP 19 Inch\n\nDisplay Type: LCD\nDiagonal Size: 19\"\nResolution: 1366 x 768\nAspect Ratio: 16:9\n1 x VGA\n\nWhat's in the box?\nHP ProDesk 400 G5\nDual Power Cable OR 2 X Single Power Cables\n19 Inch Screen\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 5500.00,
        images: {
            "REFURBISHED - HP PRODESK 400 G5 SFF - i5 - 8GB DDR4 - 240GB SSD - 19INCH - HP - LCD - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-400-g5-sff-i5-8gb-ddr4-240gb-ssd-19inch-hp-lcd-computer-set-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-400-g5-sff-i5-8gb-ddr4-240gb-ssd-19inch-hp-lcd-computer-set-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-400-g5-sff-i5-8gb-ddr4-240gb-ssd-19inch-hp-lcd-computer-set-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-400-g5-sff-i5-8gb-ddr4-240gb-ssd-19inch-hp-lcd-computer-set-4.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-400-g5-sff-i5-8gb-ddr4-240gb-ssd-19inch-hp-lcd-computer-set-5.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 177,
        handle: "refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-3",
        title: "REFURBISHED - HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 5 PRO - 8GB DDR4 - 256GB SSD - HP PRODISPLAY P202 - 20INCH - COMPUTER SET",
        description: "This refurbished HP EliteDesk 705 G4 Mini PC delivers reliable office performance in a compact form factor. Powered by an AMD Ryzen 5 Pro processor with 8GB of DDR4 memory and a 256GB solid-state drive, it handles everyday computing, administration, and POS tasks with ease. The inclusion of a 20-inch HP ProDisplay P202 monitor completes a ready-to-use desktop setup.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nMAKE:\nHP\n\nMODEL:\nEliteDesk 705 G4\n\nFORM FACTOR:\nMini PC\n\nCPU:\nAMD Ryzen 5 Pro 2400G\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nRadeon Vega 11 Graphics\n\nPORTS:\n6 x USB 3.0\n1 x Type-C\n1 x Headphone/Microphone combo port\n1 x LAN Port\n2 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nSCREEN SIZE:\n20\"\n\nRESOLUTION:\n1600 x 900\n\nBRIGHTNESS:\n250 cd/m²\n\nCOLOR SUPPORT:\n16.7 Million Colors\n\n1 x VGA\n\nWhat's in the box?\nHP EliteDesk 705 G4 Mini PC\nDual Power Cable OR 2 X Single Power Cables\n20 Inch Screen\n1 x Display Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 5250.00,
        images: {
            "REFURBISHED - HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 5 PRO - 8GB DDR4 - 256GB SSD - HP PRODISPLAY P202 - 20INCH - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-3-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-3-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-3-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-3-4.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-3-5.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 176,
        handle: "refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-3",
        title: "REFURBISHED - MECER JUPITER H610 MINI PC - I3 12TH GEN - 8GB DDR4 - 128GB SSD - PHILIPS - 20INCH - COMPUTER SET",
        description: "The Mecer Jupiter H610 Mini PC delivers reliable performance and space-saving design, making it an ideal choice for modern offices and compact workstations. Powered by an Intel Core i3-12100 processor with 8GB DDR4 memory and 128GB SSD storage, this refurbished unit offers a responsive computing experience perfect for daily tasks and professional use.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nMecer\n\nMODEL:\nJupiter H610\n\nFORM FACTOR:\nMini PC\n\nCPU:\nIntel® Core™ i3-12100\n\nRAM:\n8GB DDR4\n\nSSD:\n128GB Solid State Drive\n\nGPU:\nIntel® UHD Graphics 730\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nSCREEN SIZE:\n20\"\n\nRESOLUTION:\n1600 x 900\n\nBRIGHTNESS:\n250 cd/m²\n\nCOLOR SUPPORT:\n16.7 Million Colors\n\nPORTS:\n4 x USB 3.0\n2 x USB 2.0\n2 x Type-C\n1 x Headphone/Microphone\n1 x LAN Port\n2 x Display Port\n1 x HDMI\n1 x VGA\n\nWhat's in the box?\nMecer Jupiter H610\nDual Power Cable OR 2 X Single Power Cables\n20 Inch Screen\n1 x Display Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 5250.00,
        images: {
            "REFURBISHED - MECER JUPITER H610 MINI PC - I3 12TH GEN - 8GB DDR4 - 128GB SSD - PHILIPS - 20INCH - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-3-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-3-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-3-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-3-4.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-3-5.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 175,
        handle: "refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-2",
        title: "REFURBISHED - HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 5 PRO - 8GB DDR4 - 256GB SSD - HP PRODISPLAY P202 - 20INCH - COMPUTER SET",
        description: "Experience reliable performance with this refurbished HP EliteDesk 705 G4 Mini PC, featuring an AMD Ryzen 5 Pro processor and 8GB of DDR4 memory. This compact Mini PC is perfect for home offices, small businesses, or as a versatile desktop solution that fits neatly into any workspace. With a 256GB solid-state drive and integrated Radeon Vega 11 graphics, it delivers smooth multitasking and everyday computing power. The inclusion of a 20-inch HP ProDisplay P202 monitor completes the set, providing a clear and vibrant viewing experience for work or entertainment.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteDesk 705 G4\n\nFORM FACTOR:\nMini PC\n\nPROCESSOR:\nAMD Ryzen 5 Pro 2400G\n\nPROCESSOR SPEED:\n3.60GHz\n\nPROCESSOR CORES – THREADS:\n4 Cores – 8 Threads\n\nMEMORY:\n8GB DDR4\n\nSTORAGE:\n256GB Solid State Drive\n\nGRAPHICS:\nRadeon Vega 11 Graphics\n\nOPTICAL DRIVE:\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n6 x USB 3.0\n1 x Type-C\n1 x Headphone/Microphone combo port\n1 x LAN Port\n2 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY SPECIFICATIONS:\nScreen Size:\n20\"\n\nResolution:\n1600 x 900\n\nImage Brightness:\n250 cd/m²\n\nColor Support:\n16.7 Million Colors\n1 x VGA\n\nWhat's in the box?\nHP EliteDesk 705 G4 Mini PC\nDual Power Cable OR 2 X Single Power Cables\n20 Inch Screen\n1 x Display Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 5250.00,
        images: {
            "REFURBISHED - HP ELITEDESK 705 G4 MINI PC - AMD RYZEN 5 PRO - 8GB DDR4 - 256GB SSD - HP PRODISPLAY P202 - 20INCH - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-2-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-2-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-2-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-2-4.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-705-g4-mini-pc-amd-ryzen-5-pro-8gb-ddr4-256gb-ssd-hp-prodisplay-p202-20inch-computer-set-2-5.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 174,
        handle: "refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-2",
        title: "REFURBISHED - MECER JUPITER H610 MINI PC - I3 12TH GEN - 8GB DDR4 - 128GB SSD - PHILIPS - 20INCH - COMPUTER SET",
        description: "The refurbished Mecer Jupiter H610 Mini PC brings powerful 12th Generation Intel Core i3 processing to any workspace with its compact, space-saving design. Perfect for offices, home setups, or educational environments, this system delivers reliable performance with 8GB DDR4 memory and a 128GB SSD for fast boot times and multitasking. Connectivity is expansive with Wi-Fi, Ethernet, and a comprehensive array of USB and video ports, making it a versatile choice for modern computing needs.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nMecer\n\nMODEL:\nJupiter H610\n\nFORM FACTOR:\nMini PC\n\nCPU:\nIntel® Core™ i3-12100\n\nRAM:\n8GB DDR4\n\nSSD:\n128GB Solid State Drive\n\nGPU:\nIntel® UHD Graphics 730\n\nNETWORKING:\nEthernet LAN\nWi-Fi\n\nPORTS:\nUSB 3.0 x 4\nUSB 2.0 x 2\nType-C x 2\nHeadphone/Microphone\nLAN Port\nDisplay Port x 2\nHDMI\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY:\nPhilips Monitor\n\nScreen Size:\n20\"\n\nResolution:\n1600 x 900\n\nImage Brightness:\n250 cd/m²\n\nColor Support:\n16.7 Million Colors\n\nVideo Input:\n1 x VGA\n\nWhat's in the box?\n- Mecer Jupiter H610\n- Dual Power Cable OR 2 X Single Power Cables\n- 20 Inch Screen\n- 1 x Display Cable\n- 1 x FREE Wired Keyboard\n- 1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 5250.00,
        images: {
            "REFURBISHED - MECER JUPITER H610 MINI PC - I3 12TH GEN - 8GB DDR4 - 128GB SSD - PHILIPS - 20INCH - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-2-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-2-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-2-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-2-4.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-mecer-jupiter-h610-mini-pc-i3-12th-gen-8gb-ddr4-128gb-ssd-philips-20inch-computer-set-2-5.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 172,
        handle: "refurbished-hp-prodesk-600-g3-mini-pc-i5-8gb-ddr4-256gb-ssd-hp-v197-19inch-computer-set",
        title: "REFURBISHED - HP PRODESK 600 G3 MINI PC - i5 - 8GB DDR4 - 256GB SSD - HP V197 - 19INCH - COMPUTER SET",
        description: "The HP ProDesk 600 G3 Mini PC delivers reliable business performance in a compact footprint, making it ideal for offices, home workspaces, or educational settings. This refurbished desktop PC combines an Intel Core i5 processor with 8GB DDR4 memory and a 256GB SSD for snappy multitasking and quick boot times. Complete with a 19-inch HP V197 monitor, it offers a space-saving solution without compromising on connectivity or productivity.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nMAKE:\nHP\n\nMODEL:\nProDesk 600 G3\n\nFORM FACTOR:\nMini PC\n\nCPU:\nIntel® Core™ i5-7400T\n\nCPU SPEED:\n2.40GHz\n\nCORES – THREADS:\n4 Cores – 4 Threads\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nIntel® HD Graphics 630\n\nOPTICAL DRIVE:\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n6 x USB 3.0\n1 x Headphone/Microphone combo port\n1 x LAN Port\n1 x Display Port\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY SPECIFICATIONS:\nHP V197 19INCH\n\nScreen Size:\n19-inch LED\n\nResolution:\n1366 × 768 (HD)\n\nAspect Ratio:\n16:9 widescreen\n\nPanel Type:\nTN\n\nRefresh Rate:\n60Hz\n\nResponse Time:\n5ms\n\nBrightness:\n200 cd/m²\n\nContrast Ratio:\n600:1\n\nScreen:\nAnti-glare\n\nConnectivity:\nVGA\n\nAdjustability:\nTilt adjustable\n\nWhat's in the box?\nHP ProDesk 600 G3\nPower Unit & Power Cable\n19 Inch Screen\n1 x Display Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 4500.00,
        images: {
            "REFURBISHED - HP PRODESK 600 G3 MINI PC - i5 - 8GB DDR4 - 256GB SSD - HP V197 - 19INCH - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-600-g3-mini-pc-i5-8gb-ddr4-256gb-ssd-hp-v197-19inch-computer-set-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-600-g3-mini-pc-i5-8gb-ddr4-256gb-ssd-hp-v197-19inch-computer-set-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-600-g3-mini-pc-i5-8gb-ddr4-256gb-ssd-hp-v197-19inch-computer-set-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-600-g3-mini-pc-i5-8gb-ddr4-256gb-ssd-hp-v197-19inch-computer-set-4.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-600-g3-mini-pc-i5-8gb-ddr4-256gb-ssd-hp-v197-19inch-computer-set-5.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-600-g3-mini-pc-i5-8gb-ddr4-256gb-ssd-hp-v197-19inch-computer-set-6.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-600-g3-mini-pc-i5-8gb-ddr4-256gb-ssd-hp-v197-19inch-computer-set-7.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-prodesk-600-g3-mini-pc-i5-8gb-ddr4-256gb-ssd-hp-v197-19inch-computer-set-8.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "out"
    },

    {
        id: 171,
        handle: "refurbished-dell-optiplex-3070-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-22inch-dell-e2216h-led-computer-set",
        title: "REFURBISHED - DELL OPTIPLEX 3070 SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - 22INCH - DELL - E2216H - LED - COMPUTER SET",
        description: "Experience reliable performance with this refurbished Dell OptiPlex 3070 desktop PC. Powered by an Intel Core i5-9400T processor and paired with 8GB of DDR4 memory and a 256GB solid-state drive, this system delivers smooth multitasking and fast boot times. The compact Small Form Factor design makes it ideal for home offices or workspaces with limited desk room, while the included 22-inch LED monitor completes the setup for everyday computing needs.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nMAKE:\nDell\n\nMODEL:\nOptiPlex 3070\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-9400T\n\n1.80GHz\n\n6 Cores\n\n6 Threads\n\n32MB Intel® Smart Cache\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid-State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nNETWORKING:\nEthernet LAN\n\n10/100/1000Base-T(X)\n\nPORTS:\n4 x USB 2.0\n\n4 x USB 3.0\n\nHeadphone/Microphone combo port\n\n1 x Display port\n\n1 x LAN Port\n\n1 x HDMI 1.4\n\nDISPLAY SPECIFICATIONS:\nScreen Size: 22\"\n\nResolution: 1920 x 1080\n\nImage Contrast Ratio: 1000: 1\n\nImage Brightness: 250 cd/m²\n\nColor Support: 16.7 Million Colors\n\nVGA Connector: 1\n\nDisplay Port Connector: 1\n\nWhat's in the box?\nDell OptiPlex 3070 SFF\nDual Power Cable OR 2 X Single Power Cables\n22 Inch Screen\n1 x Display cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 5950.00,
        images: {
            "REFURBISHED - DELL OPTIPLEX 3070 SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - 22INCH - DELL - E2216H - LED - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-3070-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-22inch-dell-e2216h-led-computer-set-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-3070-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-22inch-dell-e2216h-led-computer-set-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-3070-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-22inch-dell-e2216h-led-computer-set-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-3070-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-22inch-dell-e2216h-led-computer-set-4.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-dell-optiplex-3070-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-22inch-dell-e2216h-led-computer-set-5.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 170,
        handle: "refurbished-lenovo-thinkcentre-m920s-sff-i7-8gb-ddr4-256gb-ssd-lenovo-t22v-10-22inch-lcd-computer-set",
        title: "REFURBISHED - LENOVO THINKCENTRE M920S SFF - i7 - 8GB DDR4 - 256GB SSD - LENOVO T22V-10 - 22INCH - LCD - COMPUTER SET",
        description: "The Lenovo ThinkCentre M920s Small Form Factor desktop delivers reliable everyday performance in a space-saving design. Perfect for home offices or compact workspaces, this system combines a powerful Intel Core i7 processor with 8GB of DDR4 memory and a 256GB SSD for snappy responsiveness. Paired with a 22-inch LCD monitor, it is a complete computing solution ready to use right out of the box.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre M920S\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i7-9700\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nIntel® UHD Graphics 630\n\nNETWORKING:\nEthernet LAN\n10/100/1000Base-T(X)\n\nPORTS:\nUSB 2.0 (2)\nUSB 3.0 (6)\nLAN Port\nHeadphone/Microphone combo port\nVGA\nDisplay Port (2)\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nDISPLAY:\nScreen Size: 22\" FHD\nContrast Ratio: 1000: 1\nBrightness: 250 cd/m²\nColor Support: 16.7 Million Colors\nVGA Connector: 1\nHDMI: 1\n\nWhat's in the box?\nLenovo ThinkCentre M920S SFF\nDual Power Cable OR 2 X Single Power Cables\n22 Inch Screen\n1 x Display Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 6500.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M920S SFF - i7 - 8GB DDR4 - 256GB SSD - LENOVO T22V-10 - 22INCH - LCD - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m920s-sff-i7-8gb-ddr4-256gb-ssd-lenovo-t22v-10-22inch-lcd-computer-set-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m920s-sff-i7-8gb-ddr4-256gb-ssd-lenovo-t22v-10-22inch-lcd-computer-set-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m920s-sff-i7-8gb-ddr4-256gb-ssd-lenovo-t22v-10-22inch-lcd-computer-set-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m920s-sff-i7-8gb-ddr4-256gb-ssd-lenovo-t22v-10-22inch-lcd-computer-set-4.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m920s-sff-i7-8gb-ddr4-256gb-ssd-lenovo-t22v-10-22inch-lcd-computer-set-5.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

    {
        id: 168,
        handle: "refurbished-lenovo-thinkcentre-m710s-sff-i5-8gb-ddr4-256gb-ssd-samsung-19inch-lcd-computer-set",
        title: "REFURBISHED - LENOVO THINKCENTRE M710S SFF - i5 - 8GB DDR4 - 256GB SSD - SAMSUNG - 19INCH - LCD - COMPUTER SET",
        description: "The Lenovo ThinkCentre M710s Small Form Factor desktop delivers reliable business performance in a compact design, perfect for offices, home workstations, and educational settings. Powered by an Intel Core i5 processor and equipped with 8GB of DDR4 memory and a 256GB solid state drive, this system offers responsive multitasking and quick boot times. Complete with a Samsung 19-inch LCD monitor and essential accessories, it is ready to use straight out of the box.\n\nREFURBISHED GRADE: Good condition used\n\nSPECIFICATIONS:\nBRAND:\nLenovo\n\nMODEL:\nThinkCentre M710s\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel Core i5-7400\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB Solid State Drive\n\nGPU:\nIntel HD Graphics\n\nPORTS:\n4 x USB 2.0\n4 x USB 3.0\n1 x DisplayPort\n1 x LAN Port\n1 x Headphone/Microphone combo port\n1 x VGA\n\nOPERATING SYSTEM:\nWindows 10 Pro 64 Bit\n\nDISPLAY:\nScreen Size: 19\"\nImage Contrast Ratio: 1000: 1\nImage Brightness: 250 cd/m²\nColor Support: 16.7 Million Colors\nVGA Connector: 1\n\nWhat's in the box?\nLenovo ThinkCentre M710s\nPower Cable\n19 Inch Screen\n1 x Display Cable\n1 x FREE Wired Keyboard\n1 x FREE Wired Mouse\n\nWARRANTY:\n12 Months",
        price: 3750.00,
        images: {
            "REFURBISHED - LENOVO THINKCENTRE M710S SFF - i5 - 8GB DDR4 - 256GB SSD - SAMSUNG - 19INCH - LCD - COMPUTER SET": "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m710s-sff-i5-8gb-ddr4-256gb-ssd-samsung-19inch-lcd-computer-set-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m710s-sff-i5-8gb-ddr4-256gb-ssd-samsung-19inch-lcd-computer-set-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m710s-sff-i5-8gb-ddr4-256gb-ssd-samsung-19inch-lcd-computer-set-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-lenovo-thinkcentre-m710s-sff-i5-8gb-ddr4-256gb-ssd-samsung-19inch-lcd-computer-set-4.webp"
        ],
        options: [],
        category: "Mini PCs",
        status: "out"
    },

    {
        id: 144,
        handle: "refurbished-hp-elitedesk-800-g5-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-computer",
        title: "REFURBISHED - HP ELITEDESK 800 G5 SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER",
        description: "The HP EliteDesk 800 G5 SFF is a compact and efficient desktop designed for professional use. With its Intel Core i5 processor and solid state drive, it delivers reliable performance for everyday computing tasks, office work, and home use. This refurbished desktop PC offers a space-saving design without compromising on power or connectivity.\n\nSPECIFICATIONS:\nBRAND:\nHP\n\nMODEL:\nEliteDesk 800 G5\n\nFORM FACTOR:\nSmall Form Factor\n\nCPU:\nIntel® Core™ i5-9400\n\nRAM:\n8GB DDR4\n\nSSD:\n256GB\n\nGPU:\nIntel® UHD Graphics 630\n\nDISPLAY:\nNo Monitor\n\nNETWORKING:\nEthernet LAN\n\nPORTS:\n4 x USB 2.0\n6 x USB 3.2\n1 x Headphone/Microphone combo port\n1 x LAN Port\n1 x VGA\n2 x DisplayPorts\n1 x Type-C\n\nOPERATING SYSTEM:\nWindows 11 Pro 64 Bit\n\nWhat's in the box?\nHP EliteDesk 800 G5\nPower Cable\n\nWARRANTY: 12 Months",
        price: 5500.00,
        images: {
            "REFURBISHED - HP ELITEDESK 800 G5 SFF - I5 9TH GEN - 8GB DDR4 - 256GB SSD - COMPUTER": "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-800-g5-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-computer-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-800-g5-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-computer-2.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-800-g5-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-computer-3.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-800-g5-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-computer-4.webp",
            "https://localtechza.co.za/images/Mini%20PCs/refurbished-hp-elitedesk-800-g5-sff-i5-9th-gen-8gb-ddr4-256gb-ssd-computer-5.webp"
        ],
        options: [],
        category: "Mini PCs"
    },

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
        status: "out"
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
        category: "Mini PCs",
        status: "draft"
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

    
    
    
    
    
    // =====================
    // Monitors
    // =====================
    {
        id: 223,
        handle: "refurbished-lg-24mp58vq-24inch-hd-computer-monitor",
        title: "REFURBISHED - LG 24MP58VQ - 24INCH - HD - COMPUTER MONITOR",
        description: "The LG 24MP58VQ is a 23.8-inch Full HD IPS monitor that delivers crisp, vibrant visuals and wide viewing angles, making it perfect for everyday office work, business applications, multimedia, and general home use. With HDMI and VGA connectivity and eye-care features like Reader Mode and Flicker Safe, this refurbished computer monitor offers reliable performance and comfortable viewing for any setup.\n\nSPECIFICATIONS:\nBRAND:\nLG\n\nMODEL:\n24MP58VQ\n\nSCREEN SIZE:\n24-inch\n\nDISPLAY:\nLED IPS\n\nRESOLUTION:\nFull HD (1920 × 1080)\n\nASPECT RATIO:\n16:9\n\nREFRESH RATE:\n60Hz\n\nRESPONSE TIME:\n5ms (GTG)\n\nBRIGHTNESS:\n250 cd/m²\n\nCONTRAST RATIO:\n1000:1\n\nVIEWING ANGLE:\n178° / 178°\n\nSCREEN SURFACE:\nAnti-glare\n\nCOLOUR SUPPORT:\n16.7 million colours\n\nCONNECTIVITY:\n1 × HDMI\n1 × VGA (D-Sub)\n\nWhat's in the box?\nLG 24MP58VQ\nPower Cable\n\nWARRANTY:\n12 Months",
        price: 2150.00,
        images: {
            "REFURBISHED - LG 24MP58VQ - 24INCH - HD - COMPUTER MONITOR": "https://localtechza.co.za/images/Monitors/refurbished-lg-24mp58vq-24inch-hd-computer-monitor-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Monitors/refurbished-lg-24mp58vq-24inch-hd-computer-monitor-2.webp",
            "https://localtechza.co.za/images/Monitors/refurbished-lg-24mp58vq-24inch-hd-computer-monitor-3.webp"
        ],
        options: [],
        category: "Monitors"
    },

    {
        id: 222,
        handle: "refurbished-dell-s2817q-28inch-fhd-computer-monitor",
        title: "REFURBISHED - DELL S2817Q - 28INCH - FHD - COMPUTER MONITOR",
        description: "Elevate your workspace with the refurbished Dell S2817Q 28-inch FHD monitor, a premium display designed for professional productivity and sharp visual performance. This computer monitor features accurate colour reproduction, wide viewing angles and versatile connectivity, making it an ideal choice for office environments, multitasking and everyday business use.\n\nSPECIFICATIONS:\nBRAND:\nDELL\n\nMODEL:\nS2817Q\n\nSCREEN SIZE:\n28-inch\n\nDISPLAY:\nLED IPS\n\nRESOLUTION:\n3840 × 2160\n\nASPECT RATIO:\n16:9\n\nREFRESH RATE:\n60Hz\n\nRESPONSE TIME:\n2ms (Fast)\n\nBRIGHTNESS:\n300 cd/m²\n\nCONTRAST RATIO:\n1000:1\n\nCOLOUR GAMUT:\n72% NTSC\n\nSCREEN SURFACE:\nAnti-glare\n\nCONNECTIVITY:\n2 × HDMI 2.0 (MHL)\n1 × DisplayPort 1.2\n1 × Mini DisplayPort\n1 × USB 3.0 Upstream\n2 × USB 3.0 Downstream\n1 × Audio Line-Out\n\nWhat's in the box?\nDell Monitor 28inch\nMonitor stand\nPower cable\n\nWARRANTY:\n12 Months",
        price: 3950.00,
        images: {
            "REFURBISHED - DELL S2817Q - 28INCH - FHD - COMPUTER MONITOR": "https://localtechza.co.za/images/Monitors/refurbished-dell-s2817q-28inch-fhd-computer-monitor-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Monitors/refurbished-dell-s2817q-28inch-fhd-computer-monitor-2.webp",
            "https://localtechza.co.za/images/Monitors/refurbished-dell-s2817q-28inch-fhd-computer-monitor-3.webp",
            "https://localtechza.co.za/images/Monitors/refurbished-dell-s2817q-28inch-fhd-computer-monitor-4.webp"
        ],
        options: [],
        category: "Monitors"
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
        category: "Monitors",
        status: "out"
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
        category: "PC Accessories",
        status: "out"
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
        status: "out"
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

    
    
    
    
    
    // =====================
    // Other Tech
    // =====================
    
    
    // =====================
    // Vehicle Tech
    // =====================
    {
        id: 211,
        handle: "portable-cordless-inflatable-pump",
        title: "Portable Cordless Inflatable Pump",
        description: "This portable cordless inflatable pump is the ultimate solution for riders and travelers who need reliable tire inflation on the go. Compact yet powerful, it delivers fast and efficient performance for motorcycle and bicycle tires alike, ensuring you're never stranded with a flat. Its rechargeable battery and cordless design make it the perfect companion for daily commutes or off-road adventures.\n\nSPECIFICATIONS:\nBRAND:\nPortable\n\nMOTOR TYPE:\nCordless electric\n\nPOWER SOURCE:\nRechargeable battery\n\nINFLATION RATE:\nFast inflation\n\nDISPLAY:\nDigital display\n\nUSAGE:\nMotorcycle tires\n\nBICYCLE TIRES:\nYes\n\nPOWER:\nRechargeable\n\nPORTABILITY:\nCompact\n\n- Cordless design\n\nPORTABLE:\nMini size\n\nUser manual",
        price: 550.99,
        images: {
            "Portable Cordless Inflatable Pump": "https://localtechza.co.za/images/Visual-Tech%28A%29/portable-cordless-inflatable-pump-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Visual-Tech%28A%29/portable-cordless-inflatable-pump-2.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/portable-cordless-inflatable-pump-3.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/portable-cordless-inflatable-pump-4.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/portable-cordless-inflatable-pump-5.webp"
        ],
        options: [],
        category: "Vehicle Tech"
    },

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
        category: "Vehicle Tech",
        status: "out"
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
        id: 191,
        handle: "air-mouse-remote-with-mini-keyboard-6-axis-gyro-sensor",
        title: "Air Mouse Remote with Mini Keyboard 6-Axis Gyro Sensor",
        description: "This compact air mouse remote with mini keyboard makes controlling your smart TV, TV box or PC effortless. Equipped with a 6-axis gyro sensor you can move the cursor simply by pointing, while the flip‑over QWERTY keyboard lets you type quickly for searching or presentations. It’s the ideal accessory for Android TV boxes, media centres and any smart setup where fast, wireless navigation is essential.\n\n- Model: Remote with Mini Keyboard 6-Axis Gyro Sensor\n- Key Features: 6-axis gyro sensor Built-in mini QWERTY keyboard Wireless USB receiver Compatible with Android TV boxes, smart TVs, PCs and laptops Lightweight, comfortable handheld design\n\nWHAT'S IN THE BOX?\nAir Mouse Remote with Mini Keyboard\nWireless USB receiver",
        price: 275.99,
        images: {
            "Air Mouse Remote with Mini Keyboard 6-Axis Gyro Sensor": "https://localtechza.co.za/images/Visual-Tech%28A%29/air-mouse-remote-with-mini-keyboard-6-axis-gyro-sensor-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Visual-Tech%28A%29/air-mouse-remote-with-mini-keyboard-6-axis-gyro-sensor-2.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/air-mouse-remote-with-mini-keyboard-6-axis-gyro-sensor-3.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/air-mouse-remote-with-mini-keyboard-6-axis-gyro-sensor-4.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/air-mouse-remote-with-mini-keyboard-6-axis-gyro-sensor-5.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/air-mouse-remote-with-mini-keyboard-6-axis-gyro-sensor-6.webp"
        ],
        options: [],
        category: "Visual Tech"
    },

    {
        id: 188,
        handle: "a2000-portable-projector",
        title: "A2000 Portable Projector",
        description: "The A2000 Portable Projector brings big-screen entertainment to any room with its compact, lightweight design. Perfect for movie nights or gaming sessions, this mini projector supports 1080P high definition with true color contrast for crisp, vivid pictures. With 800 lumens of brightness and a massive 50,000+ hour lamp life, it's built for long-lasting home theater use. Support for power bank power supply means you can set up your projector anywhere, whether indoors or outdoors.\n\nSPECIFICATIONS:\nBRAND:\nA2000\n\nPROCESSOR:\n\nMEMORY:\n\nSTORAGE:\n\nGPU:\n\nPORTS:\n\nLAMP LIFE:\n50,000+ hrs\n\nLUMENS:\n800 lumen\n\nRESOLUTION:\n1080P\n\nPOWER SUPPLY:\nPower bank compatible\n\nEYE PROTECTION:\nEye-caring light system",
        price: 1250.99,
        images: {
            "A2000 Portable Projector": "https://localtechza.co.za/images/Visual-Tech%28A%29/a2000-portable-projector-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Visual-Tech%28A%29/a2000-portable-projector-2.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/a2000-portable-projector-3.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/a2000-portable-projector-4.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/a2000-portable-projector-5.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/a2000-portable-projector-6.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/a2000-portable-projector-7.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/a2000-portable-projector-8.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/a2000-portable-projector-9.webp"
        ],
        options: [],
        category: "Visual Tech"
    },

    {
        id: 185,
        handle: "4k-ultra-hd-tv-stick-wifi-for-android-2-4-5g",
        title: "4K Ultra HD TV Stick Wifi For Android (2.4/5G)",
        description: "Plug into your TV and transform any screen into a smart entertainment hub. This compact streaming device runs on Android 13.0 and brings the latest apps, games and 4K content directly to your living room. With dual-band WiFi and solid performance, it’s the perfect upgrade for any non-smart TV.\n\nSPECIFICATIONS:\nBRAND:\nAllwinner\n\nPROCESSOR:\nAllwinner H313\n\nMEMORY:\n1GB DDR3\n\nSTORAGE:\n8GB\n\nCONNECTIVITY:\nIEEE 802.11 b/g/n\n\nPORTS:\nUSB 5Vdc / 1A\n\nVIDEO OUTPUT:\n1080P MPEG1/2/4 / RealVideo8/9/10 / AVC/VC-1 / RM / RMVB / Xvid/DivX3/4/5/6\n\nSUPPORTED MUSIC:\nMP3 / WMA / AAC / WAV / OGG / AC-3 / APE / FLAC\n\nSUPPORTED PHOTO:\nJPEG / BMP / GIF / PNG / TIF\n\nInput Voltage: USB 5Vdc / 1A (Kindly plug this stick into the USB port only and not into any charger blocks)\n\nRemote control power supply: 2 x AAA batteries (not included)\n\nItem Dimensions: 3 x 10 x 1cm\nItem weight: 180g\n\nPackage size: 10 x 17 x 6cm\nPackage weight: 400g\n\nWhat's in the box?\nTV Stick\nRemote control",
        price: 599.99,
        images: {
            "4K Ultra HD TV Stick Wifi For Android (2.4/5G)": "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-ultra-hd-tv-stick-wifi-for-android-2-4-5g-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-ultra-hd-tv-stick-wifi-for-android-2-4-5g-2.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-ultra-hd-tv-stick-wifi-for-android-2-4-5g-3.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-ultra-hd-tv-stick-wifi-for-android-2-4-5g-4.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-ultra-hd-tv-stick-wifi-for-android-2-4-5g-5.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-ultra-hd-tv-stick-wifi-for-android-2-4-5g-6.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-ultra-hd-tv-stick-wifi-for-android-2-4-5g-7.webp"
        ],
        options: [],
        category: "Visual Tech"
    },

    {
        id: 184,
        handle: "4k-android-tv-stick-with-voice-remote",
        title: "4K Android TV Stick with Voice Remote",
        description: "Transform your viewing experience with this 4K Android TV Stick, designed to turn any HDMI-equipped TV into a smart entertainment hub. Featuring 4K video decoding for crisp, detailed picture quality and a handy voice remote, it gives you instant access to popular streaming apps and YouTube. Its compact stick design hides neatly behind your TV, making it perfect for upgrading older sets, bedrooms, or holiday homes.\n\n- Plugs straight into your TV's HDMI port\n- 4K video decoding for sharp, detailed picture quality\n- Voice remote – search and control hands-free\n- Android TV system with access to popular streaming apps\n- Wi-Fi connectivity\n- Compact stick design hides neatly behind the TV\n- Perfect For\n- Upgrading older TVs, holiday homes, bedrooms, and travel.",
        price: 799.00,
        images: {
            "4K Android TV Stick with Voice Remote": "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-android-tv-stick-with-voice-remote-2-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-android-tv-stick-with-voice-remote-2-2.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-android-tv-stick-with-voice-remote-2-3.webp",
            "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-android-tv-stick-with-voice-remote-2-4.webp"
        ],
        options: [],
        category: "Visual Tech"
    },

    {
        id: 183,
        handle: "4k-android-tv-stick-with-voice-remote-smart-streaming-media-player",
        title: "4K Android TV Stick with Voice Remote - Smart Streaming Media Player",
        description: "Transform your viewing experience with this 4K Android TV Stick, designed to turn any HDMI-equipped television into a smart streaming hub. Enjoy crisp Ultra HD content and seamless access to a full range of apps, making it perfect for upgrading older sets or adding a second screen to your home entertainment setup.\n\nSPECIFICATIONS:\nBRAND:\nAndroid\n\nMODEL:\n4K Android TV Stick\n\nOPERATING SYSTEM:\nAndroid TV\n\nVIDEO RESOLUTION:\n4K Ultra HD\n\nCONNECTIVITY:\nHDMI\n\nREMOTE:\nVoice Remote\n\nAPPS:\nNetflix, YouTube, HBO Now, Sling, Spotify, ESPN\n\n- Google Assistant support\n\nPOWER:\nUSB charging cable included\n\nHDMI EXTENSION:\nIncluded\n\nBOX CONTENTS:\nWhat's in the box?\nAndroid TV Stick\nUSB charging/power cable\nHDMI extension cable\nUser manual",
        price: 699.00,
        images: {
            "4K Android TV Stick with Voice Remote - Smart Streaming Media Player": "https://localtechza.co.za/images/Visual-Tech%28A%29/4k-android-tv-stick-with-voice-remote-smart-streaming-media-player-1.webp"
        },
        allImages: [],
        options: [],
        category: "Visual Tech"
    },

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
        id: 190,
        handle: "ai-solar-camera-with-dual-lens-and-light-4k-wifi-security-system",
        title: "AI Solar Camera with Dual Lens and Light (4K WiFi Security System)",
        description: "Enhance your home or business security with this AI Solar Camera, a feature-rich 4K WiFi system designed for reliable off-grid operation. Combining a solar-powered design with dual lens technology and an integrated light, it delivers clear, continuous monitoring without the need for constant power. Ideal for those seeking a sustainable and effective security solution, this system offers easy WiFi connectivity and robust performance for year-round protection.\n\n- Model: Dual Lens and Light\n- Resolution: 4K\n- Connectivity: WiFi\n- Features: Solar-powered Dual lens with integrated light",
        price: 2199.00,
        images: {
            "AI Solar Camera with Dual Lens and Light (4K WiFi Security System)": "https://localtechza.co.za/images/DIY-Security%28A%29/ai-solar-camera-with-dual-lens-and-light-4k-wifi-security-system-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/DIY-Security%28A%29/ai-solar-camera-with-dual-lens-and-light-4k-wifi-security-system-2.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/ai-solar-camera-with-dual-lens-and-light-4k-wifi-security-system-3.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/ai-solar-camera-with-dual-lens-and-light-4k-wifi-security-system-4.webp"
        ],
        options: [],
        category: "Security Tech"
    },

    {
        id: 189,
        handle: "ai-camera-with-2in1-ceiling-light",
        title: "AI Camera With 2in1 Ceiling Light",
        description: "Enhance your home security with the AI Camera With 2in1 Ceiling Light, a versatile smart home security camera that combines reliable performance with dual-function convenience. This integrated camera offers live monitoring and recording capabilities, making it an ideal choice for everyday practicality and modern home protection.\n\n- Model: 2in1 Ceiling Light\n- Type: Smart home security camera\n- Function: Dual-function design covers two jobs in one unit\n- Features: Integrated camera for live monitoring and recording",
        price: 585.99,
        images: {
            "AI Camera With 2in1 Ceiling Light": "https://localtechza.co.za/images/DIY-Security%28A%29/ai-camera-with-2in1-ceiling-light-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/DIY-Security%28A%29/ai-camera-with-2in1-ceiling-light-2.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/ai-camera-with-2in1-ceiling-light-3.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/ai-camera-with-2in1-ceiling-light-4.webp"
        ],
        options: [],
        category: "Security Tech"
    },

    {
        id: 187,
        handle: "8-camera-poe-nvr-security-kit-with-full-colour-night-vision",
        title: "8-Camera PoE NVR Security Kit with Full-Colour Night Vision",
        description: "Enhance your home or business security with this complete 8-camera surveillance kit, featuring full-colour night vision and reliable 1080P Full HD monitoring. This system delivers crisp day and night recording, motion-activated alerts, and remote viewing via smartphone, PC, or tablet, giving you complete peace of mind. With easy setup and weatherproof cameras, it's the ideal solution for comprehensive property protection.\n\nSPECIFICATIONS:\nBRAND:\n8 Channel\n\nPROCESSOR:\nEmbedded System\n\nMEMORY:\n\nSTORAGE:\nSupports hard drives up to 2TB\n\nGPU:\n\nCONNECTIVITY:\nEthernet Port: RJ45 10/100Mbps\n\nPORTS:\nHDMI Video Output\nVGA Video Output\nUSB 2.0 Backup\n\nSOFTWARE:\nH.264 video compression\n\nREMOTE ACCESS:\nPC & Mac Compatible\nMobile Viewing Supported\n\nVIEWING MODES:\nSingle or 8-Channel Simultaneous Display\n\nSUPPORTED MOBILE PLATFORMS:\nAndroid\niPhone (iOS)\nWindows Mobile\nSymbian\nBlackBerry\n\nVIDEO SYSTEM:\nPAL\n\nRESOLUTION:\n700 TV Lines\n\nIMAGE SENSOR:\nPremium 1/3\" Colour Sensor\n\nVIEWING ANGLE:\n45°\n\nWEATHERPROOF RATING:\nIP66\n\nDAY & NIGHT MONITORING:\nYes\n\nINFRARED LEDs:\n36 IR LEDs per Camera\n\nMINIMUM ILLUMINATION:\n0.1 Lux\n\nPOWER SUPPLY:\nExternal Power Adapter\n\nCAMERA RESOLUTION:\n\nPACKAGE DIMENSIONS:\nWeight: 5kg\nDimensions: 38.5cm × 17cm × 27.5cm\n\nPACKAGE INCLUDES:\n1 × 8 Channel HDMI Security DVR (Hard Drive Not Included)\n8 × Colour IR Outdoor Security Cameras\n8 × 20m Video & Power Combination Cables\n1 × DVR Power Supply\n1 × Mouse\n8 × Packs of Mounting Screws\n1 × User Manual",
        price: 4499.00,
        images: {
            "8-Camera PoE NVR Security Kit with Full-Colour Night Vision": "https://localtechza.co.za/images/DIY-Security%28A%29/8-camera-poe-nvr-security-kit-with-full-colour-night-vision-1.webp"
        },
        allImages: [],
        options: [],
        category: "Security Tech"
    },

    {
        id: 186,
        handle: "4k-solar-security-cameras-outdoor-wifi",
        title: "4K Solar Security Cameras Outdoor (Wifi)",
        description: "Upgrade your home security with this advanced outdoor Wi-Fi camera featuring 8MP ultra-clear 4K HD resolution. Designed for seamless monitoring, it offers pan-and-tilt functionality with 355-degree horizontal and 90-degree vertical rotation, ensuring comprehensive coverage of your property. Equipped with efficient H.265 technology and dual strong signal antennas, this camera provides stable connectivity and reliable performance for all your surveillance needs.\n\nSPECIFICATIONS:\nMAKE:\n4K Solar Security Cameras Outdoor\n\nPROCESSOR:\nH.265 technology\n\nMEMORY:\nInternal 8000mAh rechargeable battery\n\nSTORAGE:\nCloud storage\n\nGRAPHICS:\n\nCONNECTIVITY:\nWi-Fi\n\nPORTS:\n\nSOFTWARE:\nAI human tracking real time alerts",
        price: 1299.00,
        images: {
            "4K Solar Security Cameras Outdoor (Wifi)": "https://localtechza.co.za/images/DIY-Security%28A%29/4k-solar-security-cameras-outdoor-wifi-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/DIY-Security%28A%29/4k-solar-security-cameras-outdoor-wifi-2.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/4k-solar-security-cameras-outdoor-wifi-3.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/4k-solar-security-cameras-outdoor-wifi-4.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/4k-solar-security-cameras-outdoor-wifi-5.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/4k-solar-security-cameras-outdoor-wifi-6.webp"
        ],
        options: [],
        category: "Security Tech"
    },

    {
        id: 182,
        handle: "4-lens-solar-security-camera-with-always-on-video-aov",
        title: "4-Lens Solar Security Camera with Always-On Video (AOV)",
        description: "A reliable 4-lens solar security camera is an excellent choice for homeowners and smallholders who need constant surveillance without the hassle of wiring. With Always-On Video technology, this camera keeps recording around the clock using minimal power, while the built-in solar panel ensures it stays charged even during load shedding. The device features colour night vision and infrared LEDs for clear footage after dark, and it sends instant alerts to your phone whenever motion or a human is detected. Two-way audio also lets you speak to visitors or warn off intruders from anywhere.\n\nSPECIFICATIONS:\nBRAND:\n\nMODEL:\n\nFORM FACTOR:\nOutdoor security camera\n\nNIGHT VISION:\nColour night vision and infrared\n\nMOTION DETECTION:\nMotion and human detection\n\nAUDIO:\nTwo-way audio\n\nCONNECTIVITY:\nMobile app remote live view and playback\n\nPOWER SOURCE:\nSolar panel with built-in rechargeable battery\n\nWEATHERPROOF:\nWeatherproof housing\n\nPOWER MANAGEMENT:\nAlways-On Video low-power continuous recording\n\nSOLAR PANEL:\nBuilt-in solar panel\n\n- Four lenses for wide, multi-angle coverage\n\nREMOTE ACCESS:\nRemote live view and playback through the mobile app",
        price: 1679.00,
        images: {
            "4-Lens Solar Security Camera with Always-On Video (AOV)": "https://localtechza.co.za/images/DIY-Security%28A%29/4-lens-solar-security-camera-with-always-on-video-aov-1.webp"
        },
        allImages: [],
        options: [],
        category: "Security Tech"
    },

    {
        id: 158,
        handle: "4-lens-wifi-surveillance-security-tracking-cam",
        title: "4 Lens WiFi Surveillance Security Tracking Cam",
        description: "Enhance your home or business security with this advanced 4-lens WiFi surveillance camera. Featuring 20MP resolution across four lenses, it provides comprehensive monitoring of multiple areas simultaneously. Ideal for those seeking remote PTZ control, human body and motion detection, and automatic tracking capabilities. With support for both local TF card and cloud storage options, along with infrared colour night vision and IP66 weatherproofing, this camera ensures reliable performance in any environment.\n\nSPECIFICATIONS:\nBRAND:\n4 Lens WiFi Surveillance Security Tracking Cam\n\nMODEL:\n\nRESOLUTION:\n20MP\n\nWIFI:\n2.4GHz\n\nAPP:\nFFVideo\n\nCAMERA CONFIGURATION:\nFour lens cameras simultaneously monitor four areas and display four images on a mobile application.\n\nPTZ CONTROL:\nRemote PTZ control\n\nAUDIO:\nBidirectional audio\n\nDETECTION:\nHuman body/motion detection\n\nTRACKING:\nAutomatic tracking\n\nSTORAGE:\nLocal storage (TF card) and cloud storage\n\nNIGHT VISION:\nInfrared/color night vision\n\nWEATHERPROOFING:\nIP66 dustproof and waterproof\n\nCAMERA LINKAGE:\nCamera linkage, looking in any direction\n\nNETWORK:\nSupports RJ45 wired network",
        price: 1699.00,
        images: {
            "4 Lens WiFi Surveillance Security Tracking Cam": "https://localtechza.co.za/images/DIY-Security%28A%29/4-lens-wifi-surveillance-security-tracking-cam-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/DIY-Security%28A%29/4-lens-wifi-surveillance-security-tracking-cam-2.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/4-lens-wifi-surveillance-security-tracking-cam-3.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/4-lens-wifi-surveillance-security-tracking-cam-4.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/4-lens-wifi-surveillance-security-tracking-cam-5.webp",
            "https://localtechza.co.za/images/DIY-Security%28A%29/4-lens-wifi-surveillance-security-tracking-cam-6.webp"
        ],
        options: [],
        category: "Security Tech"
    },

    {
        id: 157,
        handle: "4-lens-solar-powered-security-camera-wifi",
        title: "4 Lens Solar Powered Security Camera (WiFi)",
        description: "Enhance your home or business security with this advanced solar powered security camera. Designed for comprehensive surveillance, it features a 4 lens system that provides wide-angle and detailed views, capturing everything in stunning 2560*1440P resolution. Ideal for those seeking a reliable, wire-free security solution, this camera offers smart motion detection and full colour night vision to keep your property safe day and night.\n\n- Model: 4 Lens Solar Powered Security Camera\n- Resolution: 2560*1440P\n- Network Connectivity: WiFi\n- Night Vision: Full colour night vision with white LED illuminator up to 10 meters\n- Motion Detection: Dual induction detection system with PIR technology, detects motion up to 12 meters away\n- Rotation: 355° horizontal and 90° vertical rotation\n- Weatherproof Rating: IP66 waterproof rating, operates in temperatures -30°C to +50°C\n- Solar Power: 8W solar panel and built-in 8000mAh battery for continuous operation\n- Power Consumption: 5mA in standby mode\n- Audio: Two-way audio support\n- Points Of Interest: 4 fixed-focus lenses (80° wide-angle and detailed views)\n\nAPP: V380\n3 PTZ Auto rotate + 1 Static\nAuto tracking\nTwo-ways audio\nSolar power",
        price: 1369.00,
        images: {
            "4 Lens Solar Powered Security Camera (WiFi)": "https://localtechza.co.za/images/DIY-Security%28A%29/4-lens-solar-powered-security-camera-wifi-1.webp"
        },
        allImages: [],
        options: [],
        category: "Security Tech"
    },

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
        category: "Security Tech",
        status: "out"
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
        status: "out"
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
        id: 213,
        handle: "solar-cracked-glass-globe-ball-set-2-pcs-yellow-coloured-light",
        title: "Solar Cracked Glass Globe Ball Set (2 pcs) Yellow Coloured Light",
        description: "Add charming solar-powered ambience to your garden or patio with this unique two-piece globe light set. Featuring a creative cracked glass design, these lights cast fascinating shadows and provide a welcoming glow after dark. Powered by an integrated solar panel and dusk-to-dawn sensor, they automatically illuminate at sunset and switch off at sunrise for hassle-free operation. Ideal for adding decorative lighting to outdoor pathways, lawns, or garden beds.\n\n- Model: (2 pcs)\n- Type: Solar Garden Light\n- Colour: Yellow and Coloured\n- Sensor: Dusk to dawn sensor\n- Power Source: Solar panel\n- Light Source: LED\n- Material: Cracked glass\n- Item Set Includes: 2 x Globe lights\n\nBOX CONTENTS:\nWhat's in the box?\n2 x Solar globe lights",
        price: 350.99,
        images: {
            "Solar Cracked Glass Globe Ball Set (2 pcs) Yellow Coloured Light": "https://localtechza.co.za/images/Lighting-Tech%28A%29/solar-cracked-glass-globe-ball-set-2-pcs-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/solar-cracked-glass-globe-ball-set-2-pcs-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/solar-cracked-glass-globe-ball-set-2-pcs-3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/solar-cracked-glass-globe-ball-set-2-pcs-4.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/solar-cracked-glass-globe-ball-set-2-pcs-5.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 209,
        handle: "colourful-desktop-usb-mini-fan",
        title: "Colourful Desktop USB Mini Fan",
        description: "This compact Colourful Desktop USB Mini Fan is perfect for adding a refreshing breeze to any workspace or study area. With three adjustable speed settings and a silent copper motor, it delivers powerful airflow without the noise, making it ideal for desks, bedrooms, or offices. Its portable design and USB power options ensure you stay cool wherever you need it.\n\n- Model: Desktop USB Mini Fan\n- Type: Mini Fan\n- Speed Settings: Low/Mid/High\n- Blades: 3\n- Motor: Copper\n- Power Source: USB Rechargeable\n- Battery Capacity: 1500 mAh\n- Port Type: USB\n- Noise Level: Quiet Operation\n- Description: What's in the box? - 1x Colourful Desktop USB Mini Fan - 1x USB Charging Cable",
        price: 299.50,
        images: {
            "Colourful Desktop USB Mini Fan": "https://localtechza.co.za/images/Lighting-Tech%28A%29/colourful-desktop-usb-mini-fan-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/colourful-desktop-usb-mini-fan-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/colourful-desktop-usb-mini-fan-3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/colourful-desktop-usb-mini-fan-4.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 208,
        handle: "usb-rechargeable-3d-led-creative-wooden-book-night-light",
        title: "USB Rechargeable 3D LED Creative Wooden Book Night Light",
        description: "A compact and portable lighting solution perfect for adding a warm ambiance to any space. This creative wooden book light features a foldable, flexible design that makes it easy to carry and place anywhere, ideal for travel or bedside use. The LED illumination provides sufficient brightness to see clearly even during daytime hours, while creating a beautiful atmospheric glow at night without overwhelming the surroundings. Crafted from eco-friendly materials, it combines durability with a natural aesthetic, ensuring a safe and long-lasting lighting experience.\n\n- Light Source: LED light\n- Charging Method: USB\n- Charging Voltage: DC5V 1A\n- Charging Time: 3-4 hours\n- Use Time: 5-6 hours\n- Stand: foldable\n- Material: Eco-friendly waterproof material and wood\n- Size: 10x8x2.5cm\n- Working Voltage: DC5V 1A\n- Battery Capacity: 3.7V/small 600mAh",
        price: 299.50,
        images: {
            "USB Rechargeable 3D LED Creative Wooden Book Night Light": "https://localtechza.co.za/images/Lighting-Tech%28A%29/usb-rechargeable-3d-led-creative-wooden-book-night-light-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/usb-rechargeable-3d-led-creative-wooden-book-night-light-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/usb-rechargeable-3d-led-creative-wooden-book-night-light-3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/usb-rechargeable-3d-led-creative-wooden-book-night-light-4.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/usb-rechargeable-3d-led-creative-wooden-book-night-light-5.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/usb-rechargeable-3d-led-creative-wooden-book-night-light-6.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/usb-rechargeable-3d-led-creative-wooden-book-night-light-7.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 207,
        handle: "starfish-sky-projector-lamp",
        title: "Starfish Sky Projector Lamp",
        description: "Add a touch of serene elegance to any room with the Starfish Sky Projector Lamp, a stunning lighting solution designed to create a captivating atmosphere. Perfect for bedrooms, living rooms, or as a unique gift, this lamp projects mesmerising starry skies and ocean-inspired patterns that transform your space into a calming retreat. Its intuitive design and soothing visuals make it an ideal addition for relaxation, meditation, or simply enhancing your home decor with a hint of celestial beauty.\n\n- Model: Sky Projector Lamp\n- Light Type: Projector\n- Power Source: USB\n- Colour: White\n- Control Method: Button control\n- Features: Atmospheric lighting\n- Projection Patterns: Star and ocean wave patterns",
        price: 420.99,
        images: {
            "Starfish Sky Projector Lamp": "https://localtechza.co.za/images/Lighting-Tech%28A%29/starfish-sky-projector-lamp-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/starfish-sky-projector-lamp-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/starfish-sky-projector-lamp-3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/starfish-sky-projector-lamp-4.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/starfish-sky-projector-lamp-5.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 206,
        handle: "kitten-night-light-usb-portable-charge-remote-controller",
        title: "Kitten Night Light USB Portable Charge Remote Controller",
        description: "Add a cozy glow to any room with this adorable kitten night light. Perfect as a bedside lamp for reading or feeding, or as a calming night light for children afraid of the dark. Featuring touch control, colour-changing modes and a remote, it’s a practical and stylish addition to any home office or nursery.\n\n- Type: Night Light\n- Materials: Silicone and ABS\n- Colour: 8 Colour Changing Breathing Modes\n- Power Source: USB Portable Charge\n- Control: Remote Controller\n- Timing Function: 30/60-minute automatic shut-off\n- Safety Certification: BPA free, Food grade silicone",
        price: 350.99,
        images: {
            "Kitten Night Light USB Portable Charge Remote Controller": "https://localtechza.co.za/images/Lighting-Tech%28A%29/kitten-night-light-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/kitten-night-light-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/kitten-night-light-3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/kitten-night-light-4.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/kitten-night-light-5.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/kitten-night-light-6.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/kitten-night-light-7.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 205,
        handle: "colour-changing-led-mood-light",
        title: "Colour Changing LED Mood Light",
        description: "Add a splash of colour to your space with this versatile colour changing LED mood light. Perfect for bedrooms, living rooms, or office desks, this lamp offers 7 rich LED colors to match your mood or décor. Its portable design and USB rechargeable battery make it ideal for relaxation, reading, or setting the vibe anywhere you go.\n\n- Model: Mood Light\n- Type: LED Night Light\n- Colors: 7 colors\n- Power Source: USB Rechargeable\n- Battery: Built-in lithium-ion\n- Port: USB\n- Design: Portable cordless\n- Use: Night light, mood enhancer, decor piece\n\nWhat's in the box?:\n- LED Mood Light\n- USB charging cable",
        price: 250.99,
        images: {
            "Colour Changing LED Mood Light": "https://localtechza.co.za/images/Lighting-Tech%28A%29/colour-changing-led-mood-light-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/colour-changing-led-mood-light-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/colour-changing-led-mood-light-3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/colour-changing-led-mood-light-4.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 204,
        handle: "astronaut-space-led-night-light",
        title: "Astronaut Space LED Night Light",
        description: "Add a touch of wonder to bedtime with this astronaut-themed night light that projects captivating scenes across the ceiling. Perfect for children who love space exploration, dinosaurs, or underwater adventures, this versatile lamp offers multiple projection patterns to suit any mood. With four vibrant colours and rotating effects, it creates a soothing atmosphere that helps little ones drift off to sleep.\n\n- Projection Type: Rotating Projection\n- Light Colors: 4x light colors\n- Projection Patterns: Travelling in outer space, Age of Dinosaurs, Submarine world, Space girl, Animal planet and Happy Halloween\n- Music: Music",
        price: 350.99,
        images: {
            "Astronaut Space LED Night Light": "https://localtechza.co.za/images/Lighting-Tech%28A%29/astronaut-space-led-night-light-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/astronaut-space-led-night-light-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/astronaut-space-led-night-light-3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/astronaut-space-led-night-light-4.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 203,
        handle: "volcano-design-portable-waterless-diffuser-lamp",
        title: "Volcano Design Portable Waterless Diffuser Lamp",
        description: "The Volcano Design Portable Waterless Diffuser Lamp offers a sleek, space-saving solution for adding fragrance and ambiance to any room. Its waterless technology eliminates the mess of traditional diffusers, making it an ideal choice for bedrooms, offices, and meditation spaces. Experience the freedom of instant atmosphere without the need for water or complex setups.\n\n- Model: Portable Waterless Diffuser Lamp\n- Type: Diffuser Lamp\n- Power Source: USB Rechargeable\n- Run Time: Up to 8 hours\n- Light Modes: Cool light for clarity and focus, warm light for cozy relaxation\n- No Water Required: True\n- Compact Design: Yes",
        price: 375.99,
        images: {
            "Volcano Design Portable Waterless Diffuser Lamp": "https://localtechza.co.za/images/Lighting-Tech%28A%29/volcano-design-portable-waterless-diffuser-lamp-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/volcano-design-portable-waterless-diffuser-lamp-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/volcano-design-portable-waterless-diffuser-lamp-3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/volcano-design-portable-waterless-diffuser-lamp-4.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/volcano-design-portable-waterless-diffuser-lamp-5.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 202,
        handle: "squishy-bear-clap-night-light",
        title: "Squishy Bear Clap Night Light",
        description: "Add a touch of whimsy and soothing light to any room with this adorable Squishy Bear night light. Designed for ultimate convenience, it features intuitive hand-tap controls and a gentle clap-activated function that makes it perfect for kids' bedrooms or nurseries. With multiple colour modes including auto-changing and warm white settings, it creates the perfect ambiance for bedtime or relaxation. The soft, BPA-free silicone construction ensures it is safe for little ones to cuddle.\n\n- Model: Night Light\n- Features: Hand tap control Auto changing mode Warm white mode\n- Connectivity: Micro-USB charging\n- Material: BPA-free silicone shell\n- Safety: Soft and cuddly design\n\nWhat's in the box?\nSquishy Bear Night Light\nMicro-USB cable",
        price: 275.99,
        images: {
            "Squishy Bear Clap Night Light": "https://localtechza.co.za/images/Lighting-Tech%28A%29/squishy-bear-clap-night-light-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/squishy-bear-clap-night-light-2.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 201,
        handle: "pat-night-light-for-children",
        title: "Pat Night Light For Children",
        description: "Add a gentle glow to bedtime routines with this Pat night light for children, designed to soothe little ones and make nighttime easier for parents. This portable lamp features seven vibrant colors and two brightness levels, perfect for use as a baby night light or a calming diaper changing companion. Its rechargeable battery provides up to 10 hours of uninterrupted lighting, ensuring comfort throughout the night.\n\n- Product Type: Night light\n- Material: BPA-free silicone\n- Power Source: Rechargeable via micro USB\n- Lighting Duration: 10 hours\n- Colors: 7 colors\n- Brightness Levels: 2 levels\n- Controls: Power button and remote control\n- Features: Touch-sensitive color change, durable silicone construction, no sharp edges",
        price: 250.99,
        images: {
            "Pat Night Light For Children": "https://localtechza.co.za/images/Lighting-Tech%28A%29/pat-night-light-for-children-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/pat-night-light-for-children-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/pat-night-light-for-children-3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/pat-night-light-for-children-4.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/pat-night-light-for-children-5.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

    {
        id: 199,
        handle: "magical-moon-night-light",
        title: "Magical Moon Night Light",
        description: "Add a touch of charm to your evenings with the Magical Moon Night Light, the perfect solution for soothing fears of the dark and creating a calming atmosphere in any room. This enchanting night light replicates the moon's surface with realistic craters, offering a soft white glow that mimics real moonlight to help both children and adults relax and drift off to sleep.\n\n- Model: Night Light\n- Illumination Type: Soft white glow\n- Power Source: USB powered\n- Switch Type: Touch control\n- Features: Emits a soft white glow that mimics real moonlight Compact and versatile design Creates a relaxing ambiance perfect for bedtime routines",
        price: 199.99,
        images: {
            "Magical Moon Night Light": "https://localtechza.co.za/images/Lighting-Tech%28A%29/magical-moon-night-light-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/magical-moon-night-light-2.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/magical-moon-night-light-3.webp",
            "https://localtechza.co.za/images/Lighting-Tech%28A%29/magical-moon-night-light-4.webp"
        ],
        options: [],
        category: "Lighting Tech"
    },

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
        id: 215,
        handle: "underground-metal-detector",
        title: "Underground Metal Detector",
        description: "This underground metal detector is built for serious treasure hunters and hobbyists who need reliable performance in the field. Designed to discriminate between ferrous and non-ferrous targets, it offers adjustable sensitivity and volume control to fine-tune your search. The device features a large 202mm search coil and adjustable height settings, making it versatile for various terrains and user heights. Whether you are looking for coins, relics, or precious metals, this detector provides the depth and reliability you need.\n\nFREQUENCY:\n6KHz\n\nVOLTAGE RANGE:\n7.2~9.6V\n\nDISPLAY MODE:\nMechanical indicator mode, sound mode\n\nOPERATING MODE:\nAll metal, disc\n\nSENSITIVITY:\n>18cm / 7.09\" (Test Coin: 1 CNY)\n\nDISTINGUISH:\nFerrous and non-ferrous\n\nAdjustable\n\nVOLUME:\n\nHEADPHONE JACK:\n3.5mm\n\nBATTERY CONDITION INDICATOR:\nYES\n\nDETECT OBJECTS:\nMetal(Iron nail, iron covering, aluminum ring, small aluminum product, coins, gold, bronze, silver)\n\nDETECTION DEPTH:\n15-30cm / 3.94-11.81inch\n\nPOWER SUPPLY:\n2 x 6F22 9V battery (NOT included)\n\nSEARCH COIL DIAMETER:\n202mm / 7.95in\n\nADJUSTABLE HEIGHT OF DETECTOR:\n82-113cm / 32.28-44.49inch",
        price: 1450.99,
        images: {
            "Underground Metal Detector": "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/underground-metal-detector-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/underground-metal-detector-2.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/underground-metal-detector-3.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/underground-metal-detector-4.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/underground-metal-detector-5.webp"
        ],
        options: [],
        category: "Lifestyle Tech"
    },

    {
        id: 195,
        handle: "pulse-dual-arc-windproof-igniter",
        title: "Pulse Dual Arc Windproof Igniter",
        description: "Tired of lighters that fail when the wind picks up or the fuel runs dry? The Pulse Dual Arc Windproof Igniter is here to solve those frustrating interruptions. This advanced electric arc lighter offers reliable ignition every time, making it the perfect companion for lighting candles on a windy evening or starting a fire outdoors without the fuss of traditional fuel. Its sleek, maintenance-free design ensures your daily routine or outdoor activities run smoothly, providing consistent performance whenever you need it.\n\n- Type: Electric Arc Lighter\n- Features: Transparent shell waterproof design Windproof, oil-free, and gas-free operation Built-in anti-overcharge and anti-over discharge protections Rechargeable lithium battery with USB charging\n\n- Transparent shell waterproof design protects internal components and provides a sleek look.\n- Windproof, oil-free, and gas-free operation means no more fuss with fuel or wind interference.\n- Built-in anti-overcharge and anti-over discharge protections extend battery life, complemented by a battery energy LED indicator for easy monitoring.\n- Powered by a rechargeable lithium battery with USB charging, it delivers consistent performance in a compact size.\n\nCustomers rave about how the Pulse Dual Arc Windproof Igniter has transformed their experience: “I no longer worry about whether my lighter will work outdoors. It’s durable, efficient, and looks great with its transparent casing.”\n\nDon’t let unreliable lighters slow you down. Upgrade to the Pulse Dual Arc Windproof Igniter today and enjoy a windproof, waterproof, and maintenance-free lighter that’s ready whenever you are. Experience effortless ignition that keeps up with your lifestyle!",
        price: 295.99,
        images: {
            "Pulse Dual Arc Windproof Igniter": "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/pulse-dual-arc-windproof-igniter-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/pulse-dual-arc-windproof-igniter-2.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/pulse-dual-arc-windproof-igniter-3.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/pulse-dual-arc-windproof-igniter-4.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/pulse-dual-arc-windproof-igniter-5.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/pulse-dual-arc-windproof-igniter-6.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/pulse-dual-arc-windproof-igniter-7.webp",
            "https://localtechza.co.za/images/Lifestyle-Tech%28A%29/pulse-dual-arc-windproof-igniter-8.webp"
        ],
        options: [],
        category: "Lifestyle Tech",
        status: "out"
    },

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
        id: 155,
        handle: "waterproof-smartphone-pouch-universal-compatibility-snap-and-lock-seal-clear-window-lanyard-included",
        title: "Waterproof Smartphone Pouch Universal Compatibility Snap and Lock Seal Clear Window Lanyard Included",
        description: "Protect your phone and essentials during your next beach or pool adventure with this waterproof smartphone pouch. Designed for universal compatibility, it lets you operate your device underwater while keeping it completely dry. The clear window ensures crisp photos and easy messaging, making it the perfect accessory for kayaking, surfing, or simply relaxing by the water.\n\n- Type: Smartphone Pouch\n- Material: Waterproof\n- Seal Type: Snap and lock\n- Window: Clear\n- Compatibility: Universal compatibility with most latest smartphones\n- Features: - Snap and lock seal prevents water entry - Clear window for photos and messaging - Keeps dirt and scratches off your device - Includes lanyard for secure carrying",
        price: 50.99,
        images: {
            "Waterproof Smartphone Pouch Universal Compatibility Snap and Lock Seal Clear Window Lanyard Included": "https://localtechza.co.za/images/Mobile-Tech%28A%29/waterproof-smartphone-pouch-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/waterproof-smartphone-pouch-2.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/waterproof-smartphone-pouch-3.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/waterproof-smartphone-pouch-4.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/waterproof-smartphone-pouch-5.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 153,
        handle: "usb-travel-charger-2-port-1m-iphone",
        title: "USB Travel Charger (2 Port)(1m)(iPhone)",
        description: "This compact USB travel charger is perfect for keeping your devices powered on the go. With two ports and a 1-metre cable, you can charge your iPhone and another device simultaneously, making it an essential accessory for home, office, or travel.\n\n- Model: Travel Charger\n- Output: 5V/2.4A (Max)\n- Wide Voltage: 100V-240V",
        price: 199.99,
        images: {
            "USB Travel Charger (2 Port)(1m)(iPhone)": "https://localtechza.co.za/images/Mobile-Tech%28A%29/usb-travel-charger-2-port-1m-iphone-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/usb-travel-charger-2-port-1m-iphone-2.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    
    
    {
        id: 152,
        handle: "usb-travel-charger-2-port-1m-c-type",
        title: "USB Travel Charger (2 Port)(1m)(C-Type)",
        description: "This compact USB travel charger is perfect for keeping your devices powered on the go. With two ports and a 1-metre cable, you can charge multiple gadgets simultaneously, making it an essential accessory for home, office or travel. The wide voltage compatibility ensures reliable performance across different power sources.\n\n- Type: Travel Charger\n- Ports: 2 Port\n- Cable Length: 1m\n- Output: 5V/2.4A (Max)\n- Wide Voltage: 100V-240V",
        price: 199.99,
        images: {
            "USB Travel Charger (2 Port)(1m)(C-Type)": "https://localtechza.co.za/images/Mobile-Tech%28A%29/usb-travel-charger-2-port-1m-c-type-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/usb-travel-charger-2-port-1m-c-type-2.webp"
        ],
        options: [],
        category: "Mobile Tech"
    },

    {
        id: 151,
        handle: "universal-tablet-and-phone-holder",
        title: "Universal Tablet And Phone Holder",
        description: "Finding the perfect hands-free solution for your devices can transform your daily setup. This Universal Tablet And Phone Holder offers a secure and versatile way to enjoy videos, music, or work without constant adjustments. Designed for stability and flexibility, it is ideal for anyone seeking a reliable desktop or bedside stand that keeps their tablet or phone perfectly positioned.\n\n- Model: Tablet And Phone Holder\n- Type: Tablet And Phone Holder\n- Material: Alloy rod core and flexible hose\n- Adjustment Range: 180 degrees vertical adjustment, 360 degrees rotation\n- Clamp Range: 4.7 to 12.9 inches\n- Furniture Thickness: Up to 0.99 inches\n- Features: Triple stability enhancement, stepless lock catch design, ball head adjustment",
        price: 350.99,
        images: {
            "Universal Tablet And Phone Holder": "https://localtechza.co.za/images/Mobile-Tech%28A%29/universal-tablet-and-phone-holder-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/universal-tablet-and-phone-holder-2.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/universal-tablet-and-phone-holder-3.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/universal-tablet-and-phone-holder-4.webp",
            "https://localtechza.co.za/images/Mobile-Tech%28A%29/universal-tablet-and-phone-holder-5.webp"
        ],
        options: [],
        category: "Mobile Tech",
        status: "out"
    },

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
        status: "out"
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
        status: "out"
    },


    // =====================
    // Audio Tech
    // =====================
    {
        id: 196,
        handle: "bluetooth-helmet-dsp-and-cvc-sound-system",
        title: "Bluetooth Helmet DSP And CVC Sound System",
        description: "Upgrade your ride with the Bluetooth Helmet DSP And CVC Sound System, designed for motorcyclists and outdoor enthusiasts who demand clear communication and powerful audio. This DSP and CVC equipped headset features stable Bluetooth connectivity and delivers crisp sound even at high speeds, making it ideal for motorcycles, skiing, and horse riding. With IP67 waterproofing and a long-lasting 800-hour battery capacity, you can stay connected and entertained on any adventure.\n\n- Connectivity: Bluetooth\n- Features: DSP noise cancellation CVC stereo music noise cancellation\n- Control: Alarm clock voice assistant\n- Waterproof: IP67\n- Battery: Capacity 800 hours Play time 90 hours\n- Installation: Velcro stickers and clips for easy helmet installation\n- Microphones: Two soft and hard microphones\n- Compatible with all smartphones\n- Use Cases: Riding motorcycles, skiing, horse riding, MP3, GPS\n\nWHAT'S IN THE BOX?\nBluetooth headset\nVelcro stickers\nVelcro clips",
        price: 395.99,
        images: {
            "Bluetooth Helmet DSP And CVC Sound System": "https://localtechza.co.za/images/Audio-Tech%28A%29/bluetooth-helmet-dsp-and-cvc-sound-system-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Audio-Tech%28A%29/bluetooth-helmet-dsp-and-cvc-sound-system-2.webp",
            "https://localtechza.co.za/images/Audio-Tech%28A%29/bluetooth-helmet-dsp-and-cvc-sound-system-3.webp",
            "https://localtechza.co.za/images/Audio-Tech%28A%29/bluetooth-helmet-dsp-and-cvc-sound-system-4.webp",
            "https://localtechza.co.za/images/Audio-Tech%28A%29/bluetooth-helmet-dsp-and-cvc-sound-system-5.webp",
            "https://localtechza.co.za/images/Audio-Tech%28A%29/bluetooth-helmet-dsp-and-cvc-sound-system-6.webp"
        ],
        options: [],
        category: "Audio Tech",
        status: "out"
    },

    {
        id: 193,
        handle: "true-wireless-earbuds-with-power-bank-tws",
        title: "True Wireless Earbuds With Power Bank TWS",
        description: "Experience seamless audio freedom with these true wireless earbuds, designed for the modern user who values portability and convenience. Featuring a built-in microphone for hands-free calls and a portable power bank charging case, they are perfect for sports and on-the-go use. The lightweight design and secure fit ensure they stay in place during your active lifestyle, while the digital display keeps you informed of battery status.\n\n- Model: TWS\n- Connectivity: Bluetooth\n- Portable: Lightweight\n- Case: Rechargeable storage case\n- Features: Built-in microphone\n- Sports Design: Fit the shape of your ear perfectly and provides maximum stability\n- With Power Bank: Yes\n- With Digital Display: Yes",
        price: 175.99,
        images: {
            "True Wireless Earbuds With Power Bank TWS": "https://localtechza.co.za/images/Audio-Tech%28A%29/true-wireless-earbuds-with-power-bank-tws-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Audio-Tech%28A%29/true-wireless-earbuds-with-power-bank-tws-2.webp",
            "https://localtechza.co.za/images/Audio-Tech%28A%29/true-wireless-earbuds-with-power-bank-tws-3.webp",
            "https://localtechza.co.za/images/Audio-Tech%28A%29/true-wireless-earbuds-with-power-bank-tws-4.webp",
            "https://localtechza.co.za/images/Audio-Tech%28A%29/true-wireless-earbuds-with-power-bank-tws-5.webp",
            "https://localtechza.co.za/images/Audio-Tech%28A%29/true-wireless-earbuds-with-power-bank-tws-6.webp",
            "https://localtechza.co.za/images/Audio-Tech%28A%29/true-wireless-earbuds-with-power-bank-tws-7.webp"
        ],
        options: [],
        category: "Audio Tech"
    },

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
        category: "Audio Tech",
        status: "out"
    },


    // =====================
    // Creator Tech
    // =====================
    {
        id: 194,
        handle: "sx85-wireless-microphone-iphone-type-c-camera-pc",
        title: "SX85 Wireless Microphone (iPhone/Type C/Camera/PC)",
        description: "The SX85 wireless microphone offers versatile connectivity for creators using iPhones, USB-C devices, and PCs. Designed for vlogging, live broadcasts, and interviews, it delivers reliable high-definition audio without the need for apps or Bluetooth. With intuitive controls and a robust build, it’s an essential tool for clear sound capture.\n\n- Model: SX85 Wireless Microphone\n- Connectivity: Wireless 2.4GHz\n- Transmission Range: Up to 30 meters (98 feet)\n- Latency: Low latency\n- Noise Reduction: Intelligent noise reduction\n- Microphone Type: Omnidirectional\n- Battery: Built-in large-capacity lithium battery\n- Battery Life: 4-5 hours\n- Compatibility: iPhone, Type C, Camera, PC, Sound cards\n- Accessories Included: Headphones, windproof cover\n- Features: Real-time monitoring, real-time adjustments\n- Dodge Function: Music and microphone volume control\n- Pairing: 2-second quick pairing",
        price: 875.95,
        images: {
            "SX85 Wireless Microphone (iPhone/Type C/Camera/PC)": "https://localtechza.co.za/images/Creator-Tech%28A%29/sx85-wireless-microphone-iphone-type-c-camera-pc-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Creator-Tech%28A%29/sx85-wireless-microphone-iphone-type-c-camera-pc-2.webp",
            "https://localtechza.co.za/images/Creator-Tech%28A%29/sx85-wireless-microphone-iphone-type-c-camera-pc-3.webp",
            "https://localtechza.co.za/images/Creator-Tech%28A%29/sx85-wireless-microphone-iphone-type-c-camera-pc-4.webp",
            "https://localtechza.co.za/images/Creator-Tech%28A%29/sx85-wireless-microphone-iphone-type-c-camera-pc-5.webp",
            "https://localtechza.co.za/images/Creator-Tech%28A%29/sx85-wireless-microphone-iphone-type-c-camera-pc-6.webp"
        ],
        options: [],
        category: "Creator Tech"
    },

    {
        id: 156,
        handle: "k15-3in1-wireless-lapel-microphone",
        title: "K15 3-in-1 Wireless Lapel Microphone",
        description: "The K15 Three-In-One Wireless Lapel Microphone is the ultimate all-in-one audio solution for creators who need flexibility and crystal-clear sound. This universal wireless mic system works seamlessly with iPhones, Android phones, and cameras, delivering professional audio without the need for adapters or complicated setups. With triple-connector receivers and dual-microphone support, it is perfectly suited for interviews, tutorials, vlogging, and live streaming on platforms like YouTube and TikTok. The plug-and-play convenience and real-time audio sync make it an essential tool for anyone looking to elevate their content creation game.\n\n- Model: K15 Three-In-One Wireless Lapel Microphone\n- Receiver Type: Triple-Connector Receiver (Type-C, Lightning, and 3.5mm jack)\n- Connectivity: Wireless\n- Transmission Range: Up to 20 meters\n- Wireless Technology: 2.4GHz\n- Dual Microphones: Yes\n- Battery Life: Up to 6 hours\n- Charging: USB-C charging cable\n- Noise Reduction: Smart noise reduction\n- Audio Sync: Real-time audio sync\n- Weight: Lightweight\n- Travel Friendly: Compact and easy to carry\n- Use Cases: YouTube, TikTok, interviews, live streaming, online teaching, meetings\n\nWhat's in the box?:\nK15 Three-In-One Wireless Lapel Microphone\nReceiver unit\nDual clip-on microphones\nUSB-C charging cable",
        price: 199.99,
        images: {
            "K15 3-in-1 Wireless Lapel Microphone": "https://localtechza.co.za/images/Creator-Tech%28A%29/3in1-wireless-lapel-mobile-phones-microphone-1.webp"
        },
        allImages: [],
        options: [],
        category: "Creator Tech"
    },

    {
        id: 154,
        handle: "v8s-live-broadcast-equipment-microphone-for-live-streaming-lgt240-full-set-mobile-phone-computer-recording-f998",
        title: "V8S Live Broadcast Equipment Microphone for Live Streaming LGT240 Full Set Mobile Phone Computer Recording F998",
        description: "Enhance your audio setup with this versatile V8S live broadcast microphone set, designed for seamless streaming and recording. Perfect for creators who need a reliable condenser microphone and sound card combination that works with both mobile phones and computers, ensuring clear and professional sound every time.\n\n- Model: LGT240\n- Microphone Type: Microphone for Live Streaming\n- Applicable Audience: Live Broadcast Crowd\n- Yes Wireless: Yes\n- Pointing Feature: Cardioid Pointing\n- After-Sales Service: Shop Three Packs\n- Color: LGT240+V8, LGT240, LGT240+V8S, LGT240+F998, LGT240 Cantilever Bracket Set, LGT240 Cantilever Bracket Set (Shock Mount Upgrade), LGT240+V8 (Shock Mount Upgrade), LGT240+V8S (Shock Mount Upgrade), LGT240+F998 (Shock Mount Upgrade), LGT240+V98 (Shock Mount Upgrade), LGT240+V8S Triple Fader (Shock Mount Upgrade), LGT240+M8 (Shock Mount Upgrade), LGT240+x50 (Shock Mount Upgrade)\n- Signal-To-Noise Ratio: ≥70db\n- Frequency Response Range: 20Hz-20KHz\n- Rated Power: 5\n- Rated Voltage: 5\n- Radio: Capacitor\n- Built-In Battery: No battery",
        price: 650.99,
        images: {
            "V8S Live Broadcast Equipment Microphone for Live Streaming LGT240 Full Set Mobile Phone Computer Recording F998": "https://localtechza.co.za/images/Creator-Tech%28A%29/v8s-live-broadcast-equipment-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Creator-Tech%28A%29/v8s-live-broadcast-equipment-2.webp",
            "https://localtechza.co.za/images/Creator-Tech%28A%29/v8s-live-broadcast-equipment-3.webp"
        ],
        options: [],
        category: "Creator Tech"
    },

    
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
        status: "out"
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


    // =====================
    // Pet Tech
    // =====================
    {
        id: 192,
        handle: "anti-lost-cat-and-dog-gps-x-tag-tracker-iphone-only",
        title: "Anti-Lost Cat And Dog GPS X Tag Tracker (iPhone Only)",
        description: "The Anti-Lost Cat And Dog GPS X Tag Tracker offers a reliable way to keep tabs on your furry friends. Designed specifically for iPhone users, this compact tracker uses smart Bluetooth technology to provide real-time location updates and proximity alerts. Whether you have a curious cat or an adventurous dog, you can rest easy knowing you can easily locate your pet or belongings when needed, giving you complete peace of mind.\n\n- Model: Anti-Lost Cat And Dog GPS X Tag Tracker\n- Connectivity: Bluetooth\n- Features: Real-time tracking Proximity alerts",
        price: 375.99,
        images: {
            "Anti-Lost Cat And Dog GPS X Tag Tracker (iPhone Only)": "https://localtechza.co.za/images/Pet%20Tech/anti-lost-cat-and-dog-gps-x-tag-tracker-iphone-only-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Pet%20Tech/anti-lost-cat-and-dog-gps-x-tag-tracker-iphone-only-2.webp",
            "https://localtechza.co.za/images/Pet%20Tech/anti-lost-cat-and-dog-gps-x-tag-tracker-iphone-only-3.webp",
            "https://localtechza.co.za/images/Pet%20Tech/anti-lost-cat-and-dog-gps-x-tag-tracker-iphone-only-4.webp",
            "https://localtechza.co.za/images/Pet%20Tech/anti-lost-cat-and-dog-gps-x-tag-tracker-iphone-only-5.webp",
            "https://localtechza.co.za/images/Pet%20Tech/anti-lost-cat-and-dog-gps-x-tag-tracker-iphone-only-6.webp",
            "https://localtechza.co.za/images/Pet%20Tech/anti-lost-cat-and-dog-gps-x-tag-tracker-iphone-only-7.webp",
            "https://localtechza.co.za/images/Pet%20Tech/anti-lost-cat-and-dog-gps-x-tag-tracker-iphone-only-8.webp"
        ],
        options: [],
        category: "Pet Tech"
    },


    // =====================
    // Home Tech
    // =====================
    {
        id: 214,
        handle: "usb-automatic-fly-catcher-trap",
        title: "USB Automatic Fly Catcher Trap",
        description: "Tired of constantly swatting and spraying to keep flies at bay? The USB Automatic Fly Catcher Trap offers a smarter, hassle-free solution for maintaining a pest-free environment. This innovative device combines cutting-edge technology with practical design to deliver efficient fly control without the noise or mess of traditional methods. Its compact and portable design makes it ideal for use in kitchens, dining areas, offices, and even outdoor spaces like patios and campsites.\n\n- Power Source: USB\n- Traffic Method: intelligent sensor technology\n- Collection Container: securely captures flies\n- Design: compact and portable\n- Power: silent motor operation",
        price: 299.99,
        images: {
            "USB Automatic Fly Catcher Trap": "https://localtechza.co.za/images/Home%20Tech/usb-automatic-fly-catcher-trap-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Home%20Tech/usb-automatic-fly-catcher-trap-2.webp",
            "https://localtechza.co.za/images/Home%20Tech/usb-automatic-fly-catcher-trap-3.webp"
        ],
        options: [],
        category: "Home Tech"
    },

    {
        id: 212,
        handle: "round-design-electric-mosquito-swatter",
        title: "Round Design Electric Mosquito Swatter",
        description: "Add a buzz-free zone to your home with this sleek, rechargeable mosquito swatter designed for efficient indoor insect control. The triple-layer mesh ensures quick elimination, while the ergonomic handle and LED indicators make it comfortable and easy to use for everyday household needs.\n\n- Power: Rechargeable battery\n- Features: LED indicators safety mesh charging base\n- Use: Indoor insect control",
        price: 350.99,
        images: {
            "Round Design Electric Mosquito Swatter": "https://localtechza.co.za/images/Home%20Tech/round-design-electric-mosquito-swatter-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Home%20Tech/round-design-electric-mosquito-swatter-2.webp",
            "https://localtechza.co.za/images/Home%20Tech/round-design-electric-mosquito-swatter-3.webp",
            "https://localtechza.co.za/images/Home%20Tech/round-design-electric-mosquito-swatter-4.webp",
            "https://localtechza.co.za/images/Home%20Tech/round-design-electric-mosquito-swatter-5.webp",
            "https://localtechza.co.za/images/Home%20Tech/round-design-electric-mosquito-swatter-6.webp"
        ],
        options: [],
        category: "Home Tech"
    },

    {
        id: 210,
        handle: "led-digital-wall-clock-24-5-cm",
        title: "LED Digital Wall Clock (24.5 cm)",
        description: "This sleek LED digital wall clock is the perfect addition to any modern home or office, offering clear timekeeping with its easy-to-read display. Featuring a convenient 24.5 cm size, it provides excellent visibility and functionality for your space. The clock supports both 12 and 24-hour formats and includes temperature monitoring, making it a practical and stylish choice for any room.\n\nSPECIFICATIONS:\nBRAND:\nAvailable design will be supplied\n\nMODEL:\nLED Digital Wall Clock\n\nSIZE:\n24.5 cm\n\nTYPE:\nDigital Wall Clock\n\nDISPLAY:\nLED digital display\n\nFUNCTIONS:\n12 or 24 hour format\n°C or °F temperature display\n\nTEMPERATURE SENSING:\nRoom temperature sensing\n\nMATERIAL:\nGlass clock face\n\nSUITABLE FOR:\nLiving rooms, bedrooms, kitchens, offices, classrooms, farmhouses and gyms\n\nGIFT IDEAL:\nGreat gift choice for family and friends",
        price: 499.99,
        images: {
            "LED Digital Wall Clock (24.5 cm)": "https://localtechza.co.za/images/Home%20Tech/led-digital-wall-clock-24-5-cm-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Home%20Tech/led-digital-wall-clock-24-5-cm-2.webp",
            "https://localtechza.co.za/images/Home%20Tech/led-digital-wall-clock-24-5-cm-3.webp"
        ],
        options: [],
        category: "Home Tech"
    },

    {
        id: 200,
        handle: "mirror-function-digital-alarm-clock",
        title: "Mirror Function Digital Alarm Clock",
        description: "This sleek mirror function digital alarm clock brings together style and utility for your bedroom or living room. More than just a clock, it doubles as a high-definition makeup mirror, making it an excellent addition to any home decor setup. With a large LED digital display, it clearly shows the time, date, and temperature, while work and rest modes ensure it fits seamlessly into your daily routine. The 12/24-hour system is straightforward to operate, and the time memory function keeps everything accurate even when powered by 3 AAA batteries.\n\nSPECIFICATIONS:\nBRAND:\nMirror Function\n\nMODEL:\nDigital Alarm Clock\n\nDISPLAY TYPE:\nLED Digital\n\n- Mirror Technology\n- Time and Temperature Display\n\nFUNCTION:\nWork and Rest Modes\n12/24-Hour System\nDate Display (Month, Day, Year)\n\nPOWER SOURCE:\n3 AAA Batteries\n\nBRIGHTNESS:\nTwo Brightness Adjustments\n\nDECORATIVE STYLE:\nHome Decoration Match",
        price: 199.99,
        images: {
            "Mirror Function Digital Alarm Clock": "https://localtechza.co.za/images/Home%20Tech/mirror-function-digital-alarm-clock-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Home%20Tech/mirror-function-digital-alarm-clock-2.webp",
            "https://localtechza.co.za/images/Home%20Tech/mirror-function-digital-alarm-clock-3.webp",
            "https://localtechza.co.za/images/Home%20Tech/mirror-function-digital-alarm-clock-4.webp",
            "https://localtechza.co.za/images/Home%20Tech/mirror-function-digital-alarm-clock-5.webp"
        ],
        options: [],
        category: "Home Tech"
    },

    {
        id: 198,
        handle: "diy-modern-3d-wall-clock-glow-in-the-dark",
        title: "DIY Modern 3D Wall Clock (Glow In The Dark)",
        description: "Finding a wall clock that balances style, functionality, and an enjoyable DIY experience can be a real challenge. Many people settle for boring, noisy clocks that disrupt the peaceful ambiance of their home and require complicated installation. This often leaves your living space feeling dull and your daily routine cluttered with distractions.\n\nThese noisy, uninspired clocks can affect your life by adding unnecessary stress during quiet moments like sleep or relaxation. A clock that doesn’t complement your décor or creates ticking sounds can take away from the modern, comfortable vibe you want in your home.\n\nThe DIY Modern 3D Wall Clock (Glow in the dark) is the ideal solution to elevate your space with a stylish, silent timepiece you can assemble yourself.\n\n- Easy to assemble with just a few simple steps, making it a fun and engaging activity for friends and family\n- Silent ticking design ensures your sleep and relaxation are never interrupted\n- Glow in the dark feature adds a sleek, modern touch and makes it easy to read time in low light\n- Super easy to install and powered by a single AA battery for ultimate convenience\n\nCustomers rave about how this clock transforms their room without any hassle. One user shared, “Assembling this clock was a fun project, and now it adds such a unique and modern charm to my living room without any ticking noise.”\n\nUpgrade your home décor and enjoy a quiet, stylish timepiece that glows softly at night. Order the DIY Modern 3D Wall Clock today and experience the perfect blend of creativity, style, and silent functionality.",
        price: 275.99,
        images: {
            "DIY Modern 3D Wall Clock (Glow In The Dark)": "https://localtechza.co.za/images/Home%20Tech/diy-modern-3d-wall-clock-glow-in-the-dark-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Home%20Tech/diy-modern-3d-wall-clock-glow-in-the-dark-2.webp",
            "https://localtechza.co.za/images/Home%20Tech/diy-modern-3d-wall-clock-glow-in-the-dark-3.webp",
            "https://localtechza.co.za/images/Home%20Tech/diy-modern-3d-wall-clock-glow-in-the-dark-4.webp",
            "https://localtechza.co.za/images/Home%20Tech/diy-modern-3d-wall-clock-glow-in-the-dark-5.webp",
            "https://localtechza.co.za/images/Home%20Tech/diy-modern-3d-wall-clock-glow-in-the-dark-6.webp",
            "https://localtechza.co.za/images/Home%20Tech/diy-modern-3d-wall-clock-glow-in-the-dark-7.webp",
            "https://localtechza.co.za/images/Home%20Tech/diy-modern-3d-wall-clock-glow-in-the-dark-8.webp"
        ],
        options: [],
        category: "Home Tech"
    },

    {
        id: 197,
        handle: "diy-classic-3d-wall-clock-roman-numerals-glow-in-the-dark",
        title: "DIY Classic 3D Wall Clock (Roman Numerals)(Glow In The Dark)",
        description: "Add a timeless yet eye-catching focal point to your home or office with this stunning 3D DIY wall clock. Featuring luminous Roman numerals and a glow-in-the-dark design, it effortlessly combines style with practicality. Crafted from high-quality acrylic, this large statement piece is perfect for anyone looking to upgrade their wall decor with a unique, functional artwork that stands out day and night.\n\n- Model: Classic 3D Wall Clock\n- Type: Wall Clock\n- Size: Large\n- Material: Acrylic\n- Features: Roman Numerals Glow In The Dark DIY Assembly",
        price: 275.95,
        images: {
            "DIY Classic 3D Wall Clock (Roman Numerals)(Glow In The Dark)": "https://localtechza.co.za/images/Home%20Tech/diy-classic-3d-wall-clock-roman-numerals-glow-in-the-dark-1.webp"
        },
        allImages: [
            "https://localtechza.co.za/images/Home%20Tech/diy-classic-3d-wall-clock-roman-numerals-glow-in-the-dark-2.webp",
            "https://localtechza.co.za/images/Home%20Tech/diy-classic-3d-wall-clock-roman-numerals-glow-in-the-dark-3.webp",
            "https://localtechza.co.za/images/Home%20Tech/diy-classic-3d-wall-clock-roman-numerals-glow-in-the-dark-4.webp"
        ],
        options: [],
        category: "Home Tech"
    },

];

export default products;
