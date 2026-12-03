// data for request by on mount
module.exports.news = [
    {
        id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        pubDate: new Date('2026-05-10T09:00:00Z'),
        title: 'Scientists Discover New Species in Amazon Rainforest',
        leadText: 'Researchers have identified over 20 previously unknown species during a recent expedition.',
    },
    {
        id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
        pubDate: new Date('2026-05-09T11:30:00Z'),
        title: 'Global Renewable Energy Capacity Hits Record High',
        leadText: 'Solar and wind installations pushed total renewable capacity past 4,000 GW worldwide.',
    },
    {
        id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
        pubDate: new Date('2026-05-08T14:15:00Z'),
        title: 'New Study Links Daily Walking to Improved Brain Health',
        leadText: 'A 10-year study confirms that 30 minutes of walking per day reduces cognitive decline risk by 40%.',
    },
    {
        id: 'd4e5f6a7-b8c9-0123-defa-234567890123',
        pubDate: new Date('2026-05-07T08:45:00Z'),
        title: 'Tech Giants Agree on Open AI Safety Standards',
        leadText: 'Leading technology companies signed a joint framework to establish common AI safety benchmarks.',
    },
];

// data for lazy request
module.exports.articles = [
    {
        id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        pubDate: new Date('2026-05-10T09:00:00Z'),
        author: 'Jane Mitchell',
        title: 'Scientists Discover New Species in Amazon Rainforest',
        content: 'Researchers have identified over 20 previously unknown species during a recent expedition deep into the Amazon basin. The team, comprising 34 scientists from 11 countries, spent six weeks cataloguing flora and fauna in a rarely explored region bordering Brazil and Peru. Among the discoveries were three new amphibian species, seven insects, and a previously unseen flowering plant that locals have used medicinally for generations to treat fever and inflammation. The findings were published in the journal Nature Biodiversity and have been hailed as one of the most significant zoological discoveries of the decade. Lead botanist Dr. Elena Vasquez described the flowering plant as having an entirely novel chemical compound in its leaves that pharmaceutical researchers are already keen to study further. Conservationists are now calling for expanded protections in the region to preserve these newly found species and their habitats before they are threatened by deforestation. The Amazon loses an area the size of a football field every single minute, making rapid documentation efforts like this one critically important. Local indigenous communities have partnered with the research team to share traditional knowledge and to advocate for legal recognition of their territorial rights, which would provide a significant additional layer of protection for the biodiversity within their lands.',
    },
    {
        id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
        pubDate: new Date('2026-05-09T11:30:00Z'),
        author: 'Carlos Rivera',
        title: 'Global Renewable Energy Capacity Hits Record High',
        content: 'Solar and wind installations pushed total renewable capacity past 4,000 GW worldwide, according to the International Energy Agency\'s latest annual report. The milestone marks a decisive turning point in the global energy transition, with renewables now accounting for more than 40% of the total electricity generated globally — up from just 26% five years ago. Countries leading the charge include China, the United States, Germany, and India, each hitting national records for clean energy output in the same calendar year for the first time in history. Offshore wind farms in the North Sea alone contributed over 180 GW to Europe\'s total, while utility-scale solar projects across the Mojave and Sahara deserts are now producing power at costs lower than any fossil fuel alternative. Industry analysts predict that at the current rate of investment, fossil fuels could be displaced from the majority of power grids within the next fifteen years. The shift is also contributing to a significant reduction in energy costs for consumers across multiple continents, with average household electricity bills in Germany falling by 18% year-on-year. Battery storage technology has advanced in parallel, solving the intermittency problem that once limited renewable adoption, and grid operators report fewer blackouts and greater stability than ever before.',
    },
    {
        id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
        pubDate: new Date('2026-05-08T14:15:00Z'),
        author: 'Dr. Sarah Nguyen',
        title: 'New Study Links Daily Walking to Improved Brain Health',
        content: 'A 10-year longitudinal study confirms that just 30 minutes of walking per day reduces the risk of cognitive decline by 40%, offering what researchers are calling one of the most cost-effective public health interventions ever identified. The research, conducted across seven countries, tracked over 12,000 adults aged 50 to 80 and found consistent improvements in memory retention, attention span, and executive function among regular walkers compared to sedentary peers over the full decade. Neuroimaging data showed measurably increased hippocampal volume in those who walked daily, a region of the brain that is critical for memory formation and one of the first areas affected by Alzheimer\'s disease. Lead researcher Dr. Sarah Nguyen noted that the protective effect was particularly pronounced in individuals who began the habit in their fifties, well before any clinical symptoms of decline had appeared, suggesting that early and consistent intervention is the key. Participants who walked in natural environments such as parks and forests showed slightly stronger benefits than those walking on urban streets, pointing to a possible role for greenery and reduced noise stress. Health authorities in twelve countries are now considering incorporating specific daily walking targets into national public health guidelines, and several insurers have announced pilot programmes that would reward members financially for meeting verified movement goals tracked through wearable devices.',
    },
    {
        id: 'd4e5f6a7-b8c9-0123-defa-234567890123',
        pubDate: new Date('2026-05-07T08:45:00Z'),
        author: 'Alex Turner',
        title: 'Tech Giants Agree on Open AI Safety Standards',
        content: 'Leading technology companies signed a joint framework to establish common AI safety benchmarks, marking what many observers are describing as a historic and long-overdue moment of industry cooperation. The agreement, finalised after eighteen months of closed-door negotiations, covers transparency requirements in model training data, mandatory independent red-team testing before any large model is deployed to the public, and a shared incident reporting system for harmful or unexpected AI outputs. Signatories include every major AI lab as well as several large cloud providers who distribute AI services to millions of businesses. Critics argue the standards lack binding enforcement mechanisms and that the independent oversight body has no real power to sanction violators, while supporters counter that voluntary adoption by players of this scale sets a powerful commercial and cultural precedent that smaller companies will follow. The framework will be maintained by a newly formed independent body staffed by academic researchers, civil society representatives, ethicists, and rotating industry members who serve fixed terms to prevent regulatory capture. Governments in the EU, US, and UK have all expressed cautious support and are now actively exploring how to anchor the voluntary framework within existing and upcoming regulatory structures, potentially making some elements legally binding within the next two years. Consumer advocacy groups have welcomed the move but are pressing for public access to audit results.',
    },
    {
        id: 'e5f6a7b8-c9d0-1234-efab-345678901234',
        pubDate: new Date('2026-05-06T16:00:00Z'),
        author: 'Priya Sharma',
        title: 'Deep-Sea Expedition Uncovers Ancient Shipwreck Off Greek Coast',
        content: 'Marine archaeologists have discovered a remarkably well-preserved merchant vessel estimated to be over 2,400 years old resting on the seabed of the Aegean Sea, approximately 90 kilometres off the Greek island of Kasos. The wreck, found at a depth of 1,200 metres during a routine survey mission, contains dozens of intact amphorae still sealed with their original stoppers, several bronze artifacts including navigational instruments, and a cargo hold believed to include olive oil, wine, and dried figs originating from ancient Athens. Inscriptions on two of the amphorae have already been partially deciphered and appear to reference a merchant house mentioned in Athenian court records from the fifth century BCE, which could allow historians to trace the ship\'s journey and ownership for the first time. The site is being hailed as one of the most significant underwater archaeological finds of the century, rivalling the Antikythera wreck discovered in 1900. Thanks to the cold, low-oxygen, and high-pressure environment at that depth, organic materials including wooden hull planks, coiled rope, and what appears to be a folded textile are still partially intact — an extraordinarily rare occurrence for wooden vessels of this age. A remotely operated robotic submersible will conduct further detailed exploration over the coming months, while researchers plan a comprehensive non-invasive photogrammetric survey to produce a full three-dimensional map of the site before any physical recovery is attempted.',
    },
]