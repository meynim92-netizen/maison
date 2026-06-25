/**
 * MAISON MINIMAL - Base de données des projets
 * Ce fichier est partagé entre index.html et projet.html
 */

const projectsData = [
    {
        id: 0,
        name: "Salon Japandi",
        tag: "Résidentiel",
        category: "residentiel",
        img: "assets/japandi.png",
        desc: "Mélange de minimalisme scandinave et d'esthétique japonaise traditionnelle.",
        detailedDesc: "Ce projet de salon incarne la fusion parfaite entre le confort scandinave (hygge) et l'esthétique épurée du Japon (wabi-sabi). Situé au cœur du quartier Bastos à Yaoundé, l'appartement a bénéficié d'une restructuration complète pour maximiser la hauteur sous plafond et la pénétration de la lumière naturelle. Nous avons privilégié les matières brutes et naturelles comme le chêne massif, le lin et la terre cuite. L'éclairage a été entièrement repensé pour diffuser une lumière douce et indirecte propice à la détente.",
        location: "Bastos, Yaoundé, Cameroun",
        materials: "Chêne naturel, lin lavé beige, enduit à la chaux, céramique noire.",
        area: "45 m²",
        year: "2025"
    },
    {
        id: 1,
        name: "Studio Aether",
        tag: "Commercial",
        category: "commercial",
        img: "assets/brutalist.png",
        desc: "Un espace de travail créatif alliant béton brut, acier noir et grands volumes.",
        detailedDesc: "L'aménagement du Studio Aether à Bonapriso, Douala, visait à créer un cadre de travail à la fois stimulant et calme pour une agence de design digital. En s'appuyant sur l'architecture industrielle du bâtiment d'origine, nous avons choisi de conserver et de sublimer les murs en béton banché brut. Les espaces de travail collaboratifs et individuels sont délimités par des cloisons minimalistes en acier noir et verre texturé, favorisant la transparence sans compromettre le confort acoustique.",
        location: "Bonapriso, Douala, Cameroun",
        materials: "Béton brut verni, acier laqué noir mat, verre sablé, feutre acoustique.",
        area: "120 m²",
        year: "2026"
    },
    {
        id: 2,
        name: "Cuisine Obscure",
        tag: "Résidentiel",
        category: "residentiel",
        img: "assets/kitchen.png",
        desc: "Cuisine ouverte aux lignes pures, façades noir mat et marbre de Carrare.",
        detailedDesc: "Pour cette résidence secondaire en bord de mer à Kribi, le défi principal consistait à intégrer une cuisine haut de gamme et ultra-fonctionnelle de façon presque invisible au sein de la grande pièce de vie. Nous avons sélectionné un noir mat anti-traces pour l'intégralité des façades de meubles, contrasté par un îlot central monolithique en marbre de Carrare. Tout l'électroménager est dissimulé derrière des portes escamotables à galandage pour préserver la pureté des lignes.",
        location: "Kribi, Cameroun",
        materials: "Fenix noir mat, marbre de Carrare poli, robinetterie laiton brossé.",
        area: "25 m²",
        year: "2024"
    },
    {
        id: 3,
        name: "Chambre Cocoon",
        tag: "Résidentiel",
        category: "residentiel",
        img: "assets/bedroom.png",
        desc: "Suite parentale minimaliste propice au calme et à la sérénité.",
        detailedDesc: "Cette suite parentale située dans une villa à Bastos, Yaoundé, a été pensée comme un sanctuaire de tranquillité. Le lit plateforme en chêne brut est intégré dans un panneau mural tête de lit qui intègre discrètement des liseuses et des rangements. Les nuances de beige, de lin et de terre douce créent un cocon chaleureux, tandis que la grande ouverture vitrée donne sur un jardin privatif tropical.",
        location: "Bastos, Yaoundé, Cameroun",
        materials: "Chêne massif clair, lin naturel, peinture à l'argile, rotin tressé.",
        area: "28 m²",
        year: "2025"
    },
    {
        id: 4,
        name: "Showroom Éclat",
        tag: "Commercial",
        category: "commercial",
        img: "assets/showroom.png",
        desc: "Boutique de créateur épurée valorisant les pièces exposées comme des œuvres.",
        detailedDesc: "Le Showroom Éclat, situé sur le Boulevard de la Liberté à Akwa, Douala, redéfinit l'expérience de vente physique pour une marque de haute couture camerounaise. L'espace se veut volontairement sobre et muséal pour laisser les pièces s'exprimer. Les portants en laiton brossé s'insèrent dans des murs texturés en béton ciré, tandis qu'une lumière chaude LED dissimulée crée un cheminement fluide et élégant pour les visiteurs.",
        location: "Akwa, Douala, Cameroun",
        materials: "Béton ciré ivoire, laiton poli, miroirs fumés, dalles de pierre calcaire.",
        area: "85 m²",
        year: "2026"
    },
    {
        id: 5,
        name: "Villa Horizon",
        tag: "Résidentiel",
        category: "residentiel",
        img: "assets/hero.png",
        desc: "Villa contemporaine ouverte sur l'océan, harmonie entre béton et bois précieux.",
        detailedDesc: "Perchée sur les rochers côtiers de Kribi, la Villa Horizon est une prouesse d'architecture minimaliste. La structure combine des porte-à-faux audacieux en béton brut avec des bardages en bois précieux imputrescible local. L'espace de vie s'ouvre entièrement sur l'extérieur grâce à d'immenses baies vitrées coulissantes sans cadre, effaçant ainsi la limite entre le salon et l'horizon infini de l'océan Atlantique.",
        location: "Kribi, Cameroun",
        materials: "Béton brut, bois d'iroko, verre structurel, menuiseries minimalistes.",
        area: "350 m²",
        year: "2025"
    }
];
