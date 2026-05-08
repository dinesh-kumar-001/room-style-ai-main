import { AnalysisResult, DesignStyle, FeatureExtractionStep, AlgorithmType, AlgorithmMetrics, ComparisonResult } from '@/types/interior';

const designStyles: DesignStyle[] = [
  'modern',
  'minimalist',
  'traditional',
  'contemporary',
  'scandinavian',
  'industrial',
  'bohemian',
  'coastal'
];

type RoomType = 'Living Room' | 'Bedroom' | 'Kitchen' | 'Bathroom' | 'Dining Room' | 'Home Office' | 'Nursery' | 'Entryway';

const roomTypes: RoomType[] = [
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Bathroom',
  'Dining Room',
  'Home Office',
  'Nursery',
  'Entryway'
];

const styleDescriptions: Record<DesignStyle, string> = {
  modern: 'Clean lines, neutral colors, and sophisticated simplicity define this style.',
  minimalist: 'Less is more. Focus on essential elements with a calm, uncluttered aesthetic.',
  traditional: 'Classic elegance with rich colors, ornate details, and timeless furniture.',
  contemporary: 'Current trends blend with comfort, featuring bold accents and mixed textures.',
  scandinavian: 'Light, airy spaces with natural materials and functional beauty.',
  industrial: 'Raw materials, exposed elements, and urban charm characterize this look.',
  bohemian: 'Eclectic, colorful, and layered with global influences and artistic flair.',
  coastal: 'Breezy, relaxed atmosphere with ocean-inspired colors and natural textures.'
};

const colorPalettes: Record<DesignStyle, { name: string; colors: string[]; description: string }[]> = {
  modern: [
    { name: 'Monochrome Elegance', colors: ['#2C2C2C', '#5C5C5C', '#FFFFFF', '#B0B0B0'], description: 'Sophisticated grayscale with crisp whites' },
    { name: 'Warm Neutrals', colors: ['#E8DFD8', '#C4B7A6', '#8B7355', '#3C2415'], description: 'Earthy tones with depth' }
  ],
  minimalist: [
    { name: 'Pure Serenity', colors: ['#FFFFFF', '#F5F5F5', '#E0E0E0', '#333333'], description: 'Clean whites with subtle contrast' },
    { name: 'Zen Garden', colors: ['#F7F6F3', '#D4CFC4', '#8C9A8E', '#2D2D2D'], description: 'Soft greens and natural whites' }
  ],
  traditional: [
    { name: 'Royal Heritage', colors: ['#1E3A5F', '#8B4513', '#D4AF37', '#F5F5DC'], description: 'Deep blues, rich woods, and gold accents' },
    { name: 'Victorian Rose', colors: ['#722F37', '#D4A574', '#F0E6D2', '#2F1810'], description: 'Warm burgundy with cream and gold' }
  ],
  contemporary: [
    { name: 'Urban Chic', colors: ['#4A5568', '#ED8936', '#FFFFFF', '#2D3748'], description: 'Cool grays with vibrant orange pop' },
    { name: 'Fresh Perspective', colors: ['#38B2AC', '#E2E8F0', '#1A202C', '#FFFFFF'], description: 'Teal accents with modern neutrals' }
  ],
  scandinavian: [
    { name: 'Nordic Light', colors: ['#FFFFFF', '#F7F3EB', '#B8C5B2', '#3D3D3D'], description: 'Bright whites with soft sage' },
    { name: 'Hygge Haven', colors: ['#FDF8F3', '#E8DED3', '#9B8B7A', '#4A4A4A'], description: 'Cozy warm tones for comfort' }
  ],
  industrial: [
    { name: 'Factory Loft', colors: ['#363636', '#8B4513', '#D4D4D4', '#1A1A1A'], description: 'Raw metals and exposed brick' },
    { name: 'Concrete Jungle', colors: ['#6B7280', '#374151', '#F59E0B', '#1F2937'], description: 'Cool grays with amber warmth' }
  ],
  bohemian: [
    { name: 'Moroccan Dreams', colors: ['#C94C4C', '#E6B566', '#7BB3A0', '#2F3640'], description: 'Rich jewel tones and earthy accents' },
    { name: 'Desert Sunset', colors: ['#E07A5F', '#F2CC8F', '#81B29A', '#3D405B'], description: 'Warm terracotta with sage green' }
  ],
  coastal: [
    { name: 'Ocean Breeze', colors: ['#FFFFFF', '#87CEEB', '#2F5496', '#F5DEB3'], description: 'Crisp whites with ocean blues' },
    { name: 'Sandy Shores', colors: ['#FAF8F5', '#C9B896', '#5B8A8A', '#2C3E50'], description: 'Sandy neutrals with teal accents' }
  ]
};

// Room-specific furniture recommendations by style
const furnitureByRoomAndStyle: Record<RoomType, Record<DesignStyle, { type: string; style: string; placement: string; material: string }[]>> = {
  'Living Room': {
    modern: [
      { type: 'Sectional Sofa', style: 'Low-profile with clean lines', placement: 'Center of living area, facing focal point', material: 'Performance fabric in neutral tone' },
      { type: 'Coffee Table', style: 'Geometric with glass or marble top', placement: 'Center of seating arrangement', material: 'Brushed metal and tempered glass' },
      { type: 'Media Console', style: 'Floating wall-mounted design', placement: 'Below TV, main wall', material: 'Matte lacquer with hidden cable management' }
    ],
    minimalist: [
      { type: 'Modular Sofa', style: 'Simple, low-profile design', placement: 'Along main wall, open center', material: 'Light linen or cotton blend' },
      { type: 'Nesting Tables', style: 'Clean geometric shapes', placement: 'Beside sofa, stackable', material: 'White oak or powder-coated steel' },
      { type: 'Hidden Storage Bench', style: 'Seamless, minimal hardware', placement: 'Under window or along wall', material: 'Light wood with fabric cushion' }
    ],
    traditional: [
      { type: 'Chesterfield Sofa', style: 'Button-tufted with rolled arms', placement: 'Facing fireplace or main window', material: 'Rich leather in cognac or burgundy' },
      { type: 'Wingback Chair', style: 'Classic silhouette with carved legs', placement: 'Reading corner or beside fireplace', material: 'Damask or velvet fabric' },
      { type: 'Ornate Console', style: 'Carved details with cabriole legs', placement: 'Entry or behind sofa', material: 'Dark mahogany with marble top' }
    ],
    contemporary: [
      { type: 'Curved Sofa', style: 'Organic shape with bold silhouette', placement: 'Room center, conversation area', material: 'Boucle or textured fabric' },
      { type: 'Art-Inspired Chair', style: 'Bold color, unique form', placement: 'Corner accent or reading nook', material: 'Mixed materials, chrome and fabric' },
      { type: 'Asymmetric Bookshelf', style: 'Sculptural, statement piece', placement: 'Feature wall', material: 'Mixed wood and metal' }
    ],
    scandinavian: [
      { type: 'Danish Lounge Chair', style: 'Organic curves, slender legs', placement: 'By window for natural light', material: 'Light oak with wool cushion' },
      { type: 'Round Coffee Table', style: 'Soft edges, functional', placement: 'Center of seating area', material: 'Whitewashed ash or birch' },
      { type: 'Sheepskin Pouf', style: 'Cozy, textural accent', placement: 'Beside sofa or chair', material: 'Natural sheepskin or faux fur' }
    ],
    industrial: [
      { type: 'Leather Chesterfield', style: 'Distressed, vintage-inspired', placement: 'Open loft seating area', material: 'Aged brown leather' },
      { type: 'Metal Bar Cart', style: 'Utilitarian with wheels', placement: 'Living room corner', material: 'Black iron with wood shelves' },
      { type: 'Reclaimed Wood Coffee Table', style: 'Raw edge, metal base', placement: 'Center of seating', material: 'Salvaged timber with steel legs' }
    ],
    bohemian: [
      { type: 'Floor Cushion Seating', style: 'Layered, colorful arrangement', placement: 'Low seating area, around coffee table', material: 'Kilim, ikat, or suzani fabrics' },
      { type: 'Rattan Peacock Chair', style: 'Statement woven design', placement: 'Corner focal point', material: 'Natural rattan with cushion' },
      { type: 'Moroccan Pouf', style: 'Hand-stitched leather', placement: 'Scattered throughout space', material: 'Genuine leather in earthy tones' }
    ],
    coastal: [
      { type: 'Slipcovered Sofa', style: 'Casual, washable design', placement: 'Main seating area', material: 'White or blue linen' },
      { type: 'Wicker Accent Chair', style: 'Airy, textural piece', placement: 'Sunroom or patio transition', material: 'Natural wicker with cushion' },
      { type: 'Driftwood Coffee Table', style: 'Organic, natural form', placement: 'Center of seating area', material: 'Reclaimed driftwood with glass top' }
    ]
  },
  'Bedroom': {
    modern: [
      { type: 'Platform Bed', style: 'Low-profile with integrated nightstands', placement: 'Centered on main wall', material: 'Upholstered headboard in neutral fabric' },
      { type: 'Floating Nightstands', style: 'Wall-mounted, minimalist', placement: 'Flanking bed', material: 'Walnut or matte white lacquer' },
      { type: 'Linear Bench', style: 'Clean lines, no arms', placement: 'At foot of bed', material: 'Leather with metal frame' }
    ],
    minimalist: [
      { type: 'Tatami-Style Bed', style: 'Very low, simple frame', placement: 'Centered, breathing room on sides', material: 'Natural wood, light finish' },
      { type: 'Wall-Mounted Shelf', style: 'Slim, functional', placement: 'Beside bed as nightstand', material: 'White oak or painted wood' },
      { type: 'Simple Wardrobe', style: 'Seamless doors, no handles', placement: 'Along closet wall', material: 'White or light wood veneer' }
    ],
    traditional: [
      { type: 'Four-Poster Bed', style: 'Ornate canopy frame', placement: 'Centered on main wall', material: 'Dark mahogany or cherry wood' },
      { type: 'Antique Nightstands', style: 'Carved drawer pulls, turned legs', placement: 'Flanking bed symmetrically', material: 'Matching wood to bed frame' },
      { type: 'Vanity with Mirror', style: 'Tri-fold mirror, upholstered seat', placement: 'Near window for natural light', material: 'Painted white or wood with gilt accents' }
    ],
    contemporary: [
      { type: 'Upholstered Platform Bed', style: 'Bold headboard, channel tufting', placement: 'Feature wall, centered', material: 'Velvet or performance fabric' },
      { type: 'Sculptural Nightstand', style: 'Geometric, unique shape', placement: 'Beside bed', material: 'Mixed materials, brass and wood' },
      { type: 'Statement Armchair', style: 'Bold color accent', placement: 'Reading corner', material: 'Velvet in jewel tone' }
    ],
    scandinavian: [
      { type: 'Simple Wood Bed Frame', style: 'Clean lines, rounded edges', placement: 'Centered with space around', material: 'Light oak or birch' },
      { type: 'Woven Storage Baskets', style: 'Natural texture', placement: 'Under bed or in corner', material: 'Seagrass or rattan' },
      { type: 'Cozy Reading Chair', style: 'Curved, enveloping', placement: 'By window', material: 'Wool blend in muted tone' }
    ],
    industrial: [
      { type: 'Metal Frame Bed', style: 'Pipe or iron construction', placement: 'Against exposed brick wall', material: 'Black iron with wood platform' },
      { type: 'Vintage Trunk', style: 'Repurposed storage', placement: 'At foot of bed', material: 'Aged metal and leather' },
      { type: 'Metal Clothing Rack', style: 'Open, utilitarian', placement: 'Corner or along wall', material: 'Black pipe with wood shelf' }
    ],
    bohemian: [
      { type: 'Canopy Bed with Drapes', style: 'Flowing, romantic', placement: 'Centered, room focal point', material: 'Natural wood with sheer fabrics' },
      { type: 'Vintage Dresser', style: 'Eclectic, painted or carved', placement: 'Against wall, styled top', material: 'Reclaimed or painted wood' },
      { type: 'Floor Poufs', style: 'Extra seating, colorful', placement: 'At foot of bed or corner', material: 'Kilim or embroidered fabric' }
    ],
    coastal: [
      { type: 'Whitewashed Wood Bed', style: 'Casual, beachy headboard', placement: 'Centered on main wall', material: 'Distressed white wood' },
      { type: 'Rattan Nightstands', style: 'Airy, tropical feel', placement: 'Flanking bed', material: 'Natural rattan or bamboo' },
      { type: 'Linen Bench', style: 'Casual, soft texture', placement: 'At foot of bed', material: 'White or blue striped linen' }
    ]
  },
  'Kitchen': {
    modern: [
      { type: 'Waterfall Island', style: 'Seamless countertop edges', placement: 'Central work and dining area', material: 'Quartz or porcelain slab' },
      { type: 'Bar Stools', style: 'Backless, sculptural', placement: 'Along island counter', material: 'Leather seat with metal base' },
      { type: 'Handleless Cabinets', style: 'Push-to-open, seamless', placement: 'Upper and lower throughout', material: 'Matte lacquer or wood veneer' }
    ],
    minimalist: [
      { type: 'Integrated Appliances', style: 'Panel-ready, hidden', placement: 'Throughout kitchen', material: 'Matching cabinet fronts' },
      { type: 'Simple Counter Stools', style: 'Clean lines, no back', placement: 'Along breakfast bar', material: 'Light wood or white' },
      { type: 'Open Shelving', style: 'Floating, minimal brackets', placement: 'One wall, curated display', material: 'White oak or painted' }
    ],
    traditional: [
      { type: 'Carved Wood Island', style: 'Furniture-quality with details', placement: 'Kitchen center', material: 'Painted with butcher block top' },
      { type: 'Glass-Front Cabinets', style: 'Display dishes, mullion detail', placement: 'Upper cabinets', material: 'Painted wood with glass panels' },
      { type: 'Breakfast Nook', style: 'Built-in bench seating', placement: 'Window alcove', material: 'Upholstered cushions, wood frame' }
    ],
    contemporary: [
      { type: 'Mixed Material Island', style: 'Contrasting base and top', placement: 'Central gathering space', material: 'Wood base with marble top' },
      { type: 'Statement Bar Stools', style: 'Bold color or shape', placement: 'Island seating', material: 'Velvet or leather, brass legs' },
      { type: 'Open Display Shelving', style: 'Asymmetric arrangement', placement: 'Feature wall', material: 'Mixed metal and wood' }
    ],
    scandinavian: [
      { type: 'Simple Wood Island', style: 'Functional, clean design', placement: 'Kitchen center', material: 'Light wood with white countertop' },
      { type: 'Wishbone Counter Stools', style: 'Classic Danish design', placement: 'Along island', material: 'Light oak with woven seat' },
      { type: 'Open Wood Shelving', style: 'Simple brackets, natural', placement: 'Above counter area', material: 'Light birch or oak' }
    ],
    industrial: [
      { type: 'Butcher Block Island', style: 'Thick top, metal base', placement: 'Central workstation', material: 'Reclaimed wood with iron legs' },
      { type: 'Metal Bar Stools', style: 'Vintage factory style', placement: 'Island seating', material: 'Distressed metal or wood seat' },
      { type: 'Pipe Pot Rack', style: 'Hanging, functional', placement: 'Above island', material: 'Black iron pipe' }
    ],
    bohemian: [
      { type: 'Colorful Tile Island', style: 'Hand-painted tiles', placement: 'Kitchen focal point', material: 'Ceramic tiles, wood base' },
      { type: 'Mismatched Stools', style: 'Eclectic collection', placement: 'Around island', material: 'Various woods and colors' },
      { type: 'Open Shelving', style: 'Displaying ceramics and plants', placement: 'Kitchen walls', material: 'Reclaimed wood' }
    ],
    coastal: [
      { type: 'White Shaker Island', style: 'Classic, beachy feel', placement: 'Kitchen center', material: 'Painted white with marble or butcher block' },
      { type: 'Woven Counter Stools', style: 'Rattan or seagrass', placement: 'Island seating', material: 'Natural woven material' },
      { type: 'Glass-Front Cabinets', style: 'Airy, display dishes', placement: 'Upper cabinets', material: 'White painted with clear glass' }
    ]
  },
  'Bathroom': {
    modern: [
      { type: 'Floating Vanity', style: 'Wall-mounted, vessel sink', placement: 'Main wall, centered', material: 'Walnut or matte lacquer' },
      { type: 'Frameless Mirror', style: 'Backlit LED, minimal', placement: 'Above vanity', material: 'Polished edge glass' },
      { type: 'Freestanding Tub', style: 'Sculptural, modern shape', placement: 'Feature area, near window', material: 'Solid surface or cast stone' }
    ],
    minimalist: [
      { type: 'Integrated Sink Vanity', style: 'Seamless basin and counter', placement: 'Against main wall', material: 'White Corian or concrete' },
      { type: 'Recessed Medicine Cabinet', style: 'Flush-mount, hidden', placement: 'Above sink', material: 'Mirror with hidden storage' },
      { type: 'Linear Drain Shower', style: 'Curbless, seamless tile', placement: 'Walk-in shower area', material: 'Large format tile, linear drain' }
    ],
    traditional: [
      { type: 'Furniture-Style Vanity', style: 'Carved legs, marble top', placement: 'Centered on main wall', material: 'Painted wood with undermount sink' },
      { type: 'Ornate Mirror', style: 'Gilt frame, beveled glass', placement: 'Above vanity', material: 'Gold or silver leaf frame' },
      { type: 'Clawfoot Tub', style: 'Victorian, freestanding', placement: 'Center of bathroom', material: 'Cast iron with painted exterior' }
    ],
    contemporary: [
      { type: 'Statement Vanity', style: 'Bold color or material', placement: 'Feature wall', material: 'Colored lacquer or unique stone' },
      { type: 'Sculptural Mirror', style: 'Unusual shape, artistic', placement: 'Above vanity, statement piece', material: 'Brass frame or irregular shape' },
      { type: 'Soaking Tub', style: 'Deep, egg-shaped', placement: 'Near window or feature wall', material: 'Matte black or white composite' }
    ],
    scandinavian: [
      { type: 'Simple Wood Vanity', style: 'Light wood, clean lines', placement: 'Main wall', material: 'Oak or birch with white sink' },
      { type: 'Round Mirror', style: 'Thin frame, simple', placement: 'Above vanity', material: 'Light wood or black metal frame' },
      { type: 'Walk-In Shower', style: 'Glass enclosure, minimal', placement: 'Corner or alcove', material: 'White tile with light grout' }
    ],
    industrial: [
      { type: 'Concrete Sink Vanity', style: 'Integrated basin, raw', placement: 'Against brick or concrete wall', material: 'Poured concrete or concrete-look' },
      { type: 'Factory Mirror', style: 'Metal frame, vintage', placement: 'Above vanity', material: 'Aged iron or brass frame' },
      { type: 'Exposed Pipe Shower', style: 'Visible plumbing, industrial', placement: 'Walk-in shower area', material: 'Brass or black pipe fixtures' }
    ],
    bohemian: [
      { type: 'Vintage Dresser Vanity', style: 'Repurposed furniture', placement: 'Main wall', material: 'Painted or carved vintage piece' },
      { type: 'Rattan Mirror', style: 'Woven frame, organic', placement: 'Above vanity', material: 'Natural rattan or bamboo' },
      { type: 'Moroccan Tile Shower', style: 'Colorful patterns', placement: 'Shower area', material: 'Hand-painted zellige tiles' }
    ],
    coastal: [
      { type: 'White Shaker Vanity', style: 'Classic, beachy', placement: 'Main wall', material: 'White painted with marble top' },
      { type: 'Rope Frame Mirror', style: 'Nautical accent', placement: 'Above vanity', material: 'Natural jute or rope wrapped' },
      { type: 'Pebble Tile Shower Floor', style: 'Natural, beach-inspired', placement: 'Shower floor', material: 'River rock or pebble tile' }
    ]
  },
  'Dining Room': {
    modern: [
      { type: 'Rectangular Dining Table', style: 'Clean lines, minimal base', placement: 'Centered under lighting', material: 'Marble top with metal base' },
      { type: 'Upholstered Dining Chairs', style: 'Sleek, low-back design', placement: 'Around table', material: 'Leather or performance fabric' },
      { type: 'Credenza', style: 'Low, horizontal storage', placement: 'Against main wall', material: 'Walnut with brass hardware' }
    ],
    minimalist: [
      { type: 'Simple Dining Table', style: 'Thin profile, no apron', placement: 'Centered in room', material: 'White oak or white lacquer' },
      { type: 'Wire Frame Chairs', style: 'Transparent, airy', placement: 'Around table', material: 'White or black metal wire' },
      { type: 'Floating Sideboard', style: 'Wall-mounted, seamless', placement: 'Main wall', material: 'White with hidden handles' }
    ],
    traditional: [
      { type: 'Pedestal Dining Table', style: 'Carved base, expandable', placement: 'Centered under chandelier', material: 'Dark mahogany or cherry' },
      { type: 'Upholstered Host Chairs', style: 'High-back, arms', placement: 'Head and foot of table', material: 'Damask or velvet fabric' },
      { type: 'China Cabinet', style: 'Glass doors, carved details', placement: 'Against main wall', material: 'Matching wood to table' }
    ],
    contemporary: [
      { type: 'Live-Edge Dining Table', style: 'Sculptural base, organic top', placement: 'Room focal point', material: 'Walnut slab with metal base' },
      { type: 'Mixed Dining Chairs', style: 'Varied styles, cohesive', placement: 'Around table', material: 'Mix of materials and colors' },
      { type: 'Art Display Console', style: 'Open shelving, gallery feel', placement: 'Feature wall', material: 'Metal with glass or wood' }
    ],
    scandinavian: [
      { type: 'Extendable Dining Table', style: 'Simple, functional design', placement: 'Centered in dining area', material: 'Whitewashed ash or oak' },
      { type: 'Wishbone Chairs', style: 'Classic Danish design', placement: 'Around table', material: 'Light wood with paper cord seat' },
      { type: 'Simple Sideboard', style: 'Slender legs, wood', placement: 'Along wall', material: 'Light oak with sliding doors' }
    ],
    industrial: [
      { type: 'Reclaimed Wood Table', style: 'Raw edge, metal base', placement: 'Dining room focal point', material: 'Salvaged timber with steel legs' },
      { type: 'Metal Dining Chairs', style: 'Tolix or vintage factory', placement: 'Around table', material: 'Distressed metal' },
      { type: 'Industrial Bookshelf', style: 'Pipe and wood shelving', placement: 'Against wall for display', material: 'Black pipe with reclaimed wood' }
    ],
    bohemian: [
      { type: 'Round Pedestal Table', style: 'Carved or painted', placement: 'Centered, intimate gathering', material: 'Antique wood or painted' },
      { type: 'Mismatched Chairs', style: 'Eclectic collection', placement: 'Around table', material: 'Various vintage chairs' },
      { type: 'Moroccan Console', style: 'Carved, colorful', placement: 'Against wall', material: 'Painted wood with patterns' }
    ],
    coastal: [
      { type: 'White Trestle Table', style: 'Beachy, farmhouse feel', placement: 'Centered in dining area', material: 'Distressed white wood' },
      { type: 'Wicker Dining Chairs', style: 'Casual, natural', placement: 'Around table', material: 'Natural rattan with cushions' },
      { type: 'Rope-Wrapped Console', style: 'Nautical accent', placement: 'Against wall', material: 'White wood with rope details' }
    ]
  },
  'Home Office': {
    modern: [
      { type: 'Executive Desk', style: 'Clean lines, cable management', placement: 'Facing door or window', material: 'Walnut with metal frame' },
      { type: 'Ergonomic Chair', style: 'Mesh, modern design', placement: 'At desk', material: 'Mesh with aluminum base' },
      { type: 'Modular Shelving', style: 'Wall-mounted system', placement: 'Behind or beside desk', material: 'Metal with wood shelves' }
    ],
    minimalist: [
      { type: 'Wall-Mounted Desk', style: 'Floating, foldable', placement: 'Against wall, space-saving', material: 'White lacquer or light wood' },
      { type: 'Simple Task Chair', style: 'Clean, no armrests', placement: 'At desk', material: 'White or wood frame' },
      { type: 'Hidden Storage Cabinet', style: 'Seamless, organized', placement: 'Closet or wall unit', material: 'White with push-latch doors' }
    ],
    traditional: [
      { type: 'Partner Desk', style: 'Double-sided, ornate', placement: 'Centered in room', material: 'Dark wood with leather top' },
      { type: 'Tufted Leather Chair', style: 'Executive, high-back', placement: 'At desk', material: 'Rich leather with nailhead trim' },
      { type: 'Barrister Bookcase', style: 'Glass-front doors', placement: 'Wall unit', material: 'Dark mahogany' }
    ],
    contemporary: [
      { type: 'Sculptural Desk', style: 'Unique base design', placement: 'Room feature', material: 'Mixed materials, wood and metal' },
      { type: 'Designer Task Chair', style: 'Bold color, ergonomic', placement: 'At desk', material: 'Fabric in accent color' },
      { type: 'Asymmetric Bookshelf', style: 'Artistic display', placement: 'Feature wall', material: 'Mixed wood and metal' }
    ],
    scandinavian: [
      { type: 'Simple Writing Desk', style: 'Slender legs, drawer', placement: 'Near window for light', material: 'Light oak or birch' },
      { type: 'Danish Task Chair', style: 'Classic design, comfortable', placement: 'At desk', material: 'Light wood with wool seat' },
      { type: 'String Shelving', style: 'Modular, airy', placement: 'Above or beside desk', material: 'White metal with wood shelves' }
    ],
    industrial: [
      { type: 'Pipe Desk', style: 'Iron pipe frame', placement: 'Against brick wall', material: 'Reclaimed wood top, pipe legs' },
      { type: 'Vintage Office Chair', style: 'Leather, metal base', placement: 'At desk', material: 'Distressed leather' },
      { type: 'Metal Filing Cabinet', style: 'Vintage industrial', placement: 'Beside desk', material: 'Aged metal, multiple drawers' }
    ],
    bohemian: [
      { type: 'Vintage Desk', style: 'Eclectic, character', placement: 'Near inspiration wall', material: 'Painted or carved wood' },
      { type: 'Rattan Desk Chair', style: 'Natural, comfortable', placement: 'At desk', material: 'Rattan with cushion' },
      { type: 'Ladder Bookshelf', style: 'Leaning, casual', placement: 'Against wall', material: 'Wood with colorful accessories' }
    ],
    coastal: [
      { type: 'White Campaign Desk', style: 'Classic, hardware detail', placement: 'Facing window', material: 'White painted with brass hardware' },
      { type: 'Wicker Office Chair', style: 'Casual, beachy', placement: 'At desk', material: 'Natural wicker with cushion' },
      { type: 'Open Shelving', style: 'Airy, display books and shells', placement: 'Behind desk', material: 'White painted wood' }
    ]
  },
  'Nursery': {
    modern: [
      { type: 'Convertible Crib', style: 'Clean lines, grows with child', placement: 'Against main wall', material: 'White lacquer or walnut' },
      { type: 'Modern Glider', style: 'Slim profile, comfortable', placement: 'Near crib for feeding', material: 'Performance fabric, metal base' },
      { type: 'Changing Table Dresser', style: 'Integrated changing area', placement: 'Near closet', material: 'Matching wood to crib' }
    ],
    minimalist: [
      { type: 'Simple Crib', style: 'No fuss, clean design', placement: 'Centered on wall', material: 'Natural wood or white' },
      { type: 'Floor Pouf', style: 'Low seating for play', placement: 'Play area', material: 'Washable cotton' },
      { type: 'Wall-Mounted Shelves', style: 'Book display, minimal', placement: 'Reading corner', material: 'White or light wood' }
    ],
    traditional: [
      { type: 'Ornate Crib', style: 'Carved details, classic', placement: 'Focal wall', material: 'White painted with decorative spindles' },
      { type: 'Classic Rocker', style: 'Traditional wooden rocker', placement: 'Near window', material: 'Painted wood with cushions' },
      { type: 'Armoire', style: 'Classic storage piece', placement: 'Against wall', material: 'Painted white with carved details' }
    ],
    contemporary: [
      { type: 'Geometric Crib', style: 'Unique shape, bold', placement: 'Room focal point', material: 'Acrylic and wood combination' },
      { type: 'Swivel Glider', style: 'Modern, multi-function', placement: 'Corner of room', material: 'Velvet in soft color' },
      { type: 'Modular Storage', style: 'Customizable cubes', placement: 'Along wall', material: 'Mixed colors, safe materials' }
    ],
    scandinavian: [
      { type: 'Natural Wood Crib', style: 'Simple, organic shape', placement: 'Main wall', material: 'Light birch or beech' },
      { type: 'Sheepskin Rug', style: 'Soft, natural', placement: 'Play area floor', material: 'Natural or faux sheepskin' },
      { type: 'Woven Baskets', style: 'Storage and decor', placement: 'Shelves and floor', material: 'Seagrass or rattan' }
    ],
    industrial: [
      { type: 'Metal Frame Crib', style: 'Clean, industrial', placement: 'Against accent wall', material: 'Black metal with wood slats' },
      { type: 'Vintage Leather Pouf', style: 'Rustic seating', placement: 'Reading corner', material: 'Distressed leather' },
      { type: 'Pipe Bookshelf', style: 'Open, industrial', placement: 'Book display area', material: 'Black pipe with wood shelves' }
    ],
    bohemian: [
      { type: 'Rattan Crib', style: 'Natural, boho chic', placement: 'Near window for light', material: 'Natural rattan' },
      { type: 'Macrame Swing Chair', style: 'Hanging, cozy', placement: 'Corner for nursing', material: 'Natural cotton macrame' },
      { type: 'Vintage Dresser', style: 'Colorful, eclectic', placement: 'Changing area', material: 'Painted with unique hardware' }
    ],
    coastal: [
      { type: 'White Spindle Crib', style: 'Beachy, classic', placement: 'Main wall', material: 'White painted wood' },
      { type: 'Rope Basket Storage', style: 'Nautical, functional', placement: 'Throughout room', material: 'Natural jute rope' },
      { type: 'Wicker Rocker', style: 'Casual, comfortable', placement: 'Near crib', material: 'White wicker with cushions' }
    ]
  },
  'Entryway': {
    modern: [
      { type: 'Console Table', style: 'Slim, geometric', placement: 'Against entry wall', material: 'Metal frame with marble top' },
      { type: 'Wall Mirror', style: 'Oversized, minimal frame', placement: 'Above console', material: 'Frameless or thin metal' },
      { type: 'Bench', style: 'Upholstered, no back', placement: 'Below coat area', material: 'Leather with metal legs' }
    ],
    minimalist: [
      { type: 'Floating Shelf', style: 'Simple key drop', placement: 'Entry wall', material: 'White or light wood' },
      { type: 'Round Mirror', style: 'Clean, simple', placement: 'Above shelf', material: 'Thin black metal frame' },
      { type: 'Wall Hooks', style: 'Individual, minimal', placement: 'Beside door', material: 'White or wood pegs' }
    ],
    traditional: [
      { type: 'Hall Table', style: 'Carved legs, drawers', placement: 'Entry wall, centered', material: 'Dark wood with brass pulls' },
      { type: 'Ornate Mirror', style: 'Gilt frame, beveled', placement: 'Above hall table', material: 'Gold leaf frame' },
      { type: 'Umbrella Stand', style: 'Ceramic, classic', placement: 'Near door', material: 'Porcelain or brass' }
    ],
    contemporary: [
      { type: 'Sculptural Console', style: 'Art piece design', placement: 'Entry focal point', material: 'Mixed materials' },
      { type: 'Irregular Mirror', style: 'Asymmetric shape', placement: 'Feature wall', material: 'Frameless or brass' },
      { type: 'Storage Bench', style: 'Hidden storage, modern', placement: 'Under coat hooks', material: 'Upholstered with lift top' }
    ],
    scandinavian: [
      { type: 'Simple Wood Bench', style: 'Slender, functional', placement: 'Entry wall', material: 'Light oak with shelf below' },
      { type: 'Round Mirror', style: 'Leather strap hanging', placement: 'Above bench', material: 'Light wood with leather detail' },
      { type: 'Wall Coat Rack', style: 'Dowel pegs, horizontal', placement: 'Entry wall', material: 'Light wood' }
    ],
    industrial: [
      { type: 'Pipe Console', style: 'Iron pipe frame', placement: 'Entry wall', material: 'Reclaimed wood and pipe' },
      { type: 'Factory Mirror', style: 'Riveted frame', placement: 'Above console', material: 'Aged metal frame' },
      { type: 'Vintage Locker', style: 'Repurposed storage', placement: 'Against wall', material: 'Distressed metal' }
    ],
    bohemian: [
      { type: 'Carved Console', style: 'Moroccan or Indian', placement: 'Entry wall', material: 'Carved wood, colorful paint' },
      { type: 'Sunburst Mirror', style: 'Statement piece', placement: 'Above console', material: 'Gold or natural material' },
      { type: 'Colorful Bench', style: 'Upholstered, patterned', placement: 'Entry seating', material: 'Kilim or mudcloth fabric' }
    ],
    coastal: [
      { type: 'White Console', style: 'Beachy, weathered', placement: 'Entry wall', material: 'Distressed white wood' },
      { type: 'Rope Mirror', style: 'Nautical frame', placement: 'Above console', material: 'Natural jute or manila rope' },
      { type: 'Bench with Baskets', style: 'Storage below', placement: 'Entry seating', material: 'White wood with seagrass baskets' }
    ]
  }
};

// Room-specific lighting recommendations
const lightingByRoomAndStyle: Record<RoomType, Record<DesignStyle, { type: string; style: string; placement: string; intensity: string }[]>> = {
  'Living Room': {
    modern: [
      { type: 'Linear Pendant', style: 'Sleek LED bar design', placement: 'Above seating area', intensity: 'Dimmable, 3000K warm white' },
      { type: 'Recessed Lighting', style: 'Trimless, seamless', placement: 'Ceiling grid pattern', intensity: 'Layered zones, adjustable' },
      { type: 'Arc Floor Lamp', style: 'Sculptural metal curve', placement: 'Behind sofa', intensity: 'Focused task lighting' }
    ],
    minimalist: [
      { type: 'Paper Lantern', style: 'Soft, diffused glow', placement: 'Corner of room', intensity: 'Ambient, warm tone' },
      { type: 'Hidden LED Strips', style: 'Invisible source', placement: 'Under cabinets, along ceiling', intensity: 'Indirect, customizable' },
      { type: 'Simple Floor Lamp', style: 'Clean, single stem', placement: 'Beside seating', intensity: 'Reading light' }
    ],
    traditional: [
      { type: 'Crystal Chandelier', style: 'Multi-tiered, ornate', placement: 'Room center', intensity: 'Bright, celebratory' },
      { type: 'Brass Sconces', style: 'Classic candle-style', placement: 'Flanking fireplace', intensity: 'Warm accent lighting' },
      { type: 'Tiffany Table Lamp', style: 'Stained glass shade', placement: 'Side table', intensity: 'Colorful ambient glow' }
    ],
    contemporary: [
      { type: 'Sculptural Pendant', style: 'Art-piece lighting', placement: 'Statement position', intensity: 'Bold focal lighting' },
      { type: 'Smart Track Lighting', style: 'Adjustable heads', placement: 'Gallery wall', intensity: 'Directional, app-controlled' },
      { type: 'Neon Art Light', style: 'Custom shape', placement: 'Feature wall', intensity: 'Ambient accent' }
    ],
    scandinavian: [
      { type: 'Woven Pendant', style: 'Natural fiber', placement: 'Above seating', intensity: 'Warm, filtered light' },
      { type: 'Candle Holders', style: 'Brass, clustered', placement: 'Coffee table, shelves', intensity: 'Soft, hygge ambiance' },
      { type: 'Adjustable Floor Lamp', style: 'Classic Danish', placement: 'Reading corner', intensity: 'Focused task lighting' }
    ],
    industrial: [
      { type: 'Cage Pendant', style: 'Exposed bulb, metal', placement: 'Above seating', intensity: 'Edison bulb, warm' },
      { type: 'Pipe Wall Sconce', style: 'Plumbing-inspired', placement: 'Feature wall', intensity: 'Directional' },
      { type: 'Factory Floor Lamp', style: 'Tripod design', placement: 'Reading corner', intensity: 'Strong task lighting' }
    ],
    bohemian: [
      { type: 'Moroccan Lantern', style: 'Pierced metal, colorful', placement: 'Hanging or table', intensity: 'Patterned light play' },
      { type: 'Beaded Chandelier', style: 'Wood or shell', placement: 'Room center', intensity: 'Organic, diffused' },
      { type: 'String Lights', style: 'Globe or Edison', placement: 'Draped on walls', intensity: 'Festive ambient' }
    ],
    coastal: [
      { type: 'Rope Pendant', style: 'Nautical wrapped', placement: 'Above coffee table', intensity: 'Casual, bright' },
      { type: 'Shell Chandelier', style: 'Capiz or natural', placement: 'Room center', intensity: 'Shimmering, reflective' },
      { type: 'Woven Rattan Lamp', style: 'Airy, natural', placement: 'Corner', intensity: 'Soft, beach-inspired' }
    ]
  },
  'Bedroom': {
    modern: [
      { type: 'Pendant Lights', style: 'Asymmetric or sculptural', placement: 'Flanking bed', intensity: 'Soft, dimmable' },
      { type: 'Cove Lighting', style: 'Hidden LED strips', placement: 'Behind headboard', intensity: 'Ambient glow' },
      { type: 'Reading Sconces', style: 'Adjustable arm', placement: 'Beside bed', intensity: 'Focused task' }
    ],
    minimalist: [
      { type: 'Paper Globe Pendant', style: 'Soft, round', placement: 'Center of room', intensity: 'Gentle ambient' },
      { type: 'Slim Wall Sconces', style: 'Minimal profile', placement: 'Flanking bed', intensity: 'Soft reading light' },
      { type: 'Under-Bed LED Strip', style: 'Hidden glow', placement: 'Under bed frame', intensity: 'Night light effect' }
    ],
    traditional: [
      { type: 'Mini Chandelier', style: 'Crystal or brass', placement: 'Room center', intensity: 'Elegant ambient' },
      { type: 'Bedside Table Lamps', style: 'Classic ceramic or brass', placement: 'Nightstands', intensity: 'Soft reading light' },
      { type: 'Vanity Mirror Sconces', style: 'Flanking mirror', placement: 'Vanity area', intensity: 'Flattering task light' }
    ],
    contemporary: [
      { type: 'Statement Pendant', style: 'Bold, artistic', placement: 'Above bed or center', intensity: 'Dimmable focal' },
      { type: 'Linear Wall Light', style: 'Horizontal behind headboard', placement: 'Behind bed', intensity: 'Indirect ambient' },
      { type: 'Touch Bedside Lamps', style: 'Modern, smart', placement: 'Nightstands', intensity: 'Adjustable' }
    ],
    scandinavian: [
      { type: 'Fabric Pendant', style: 'Soft, organic shape', placement: 'Room center', intensity: 'Warm diffused' },
      { type: 'Wood Base Table Lamps', style: 'Natural materials', placement: 'Nightstands', intensity: 'Cozy reading light' },
      { type: 'Candles', style: 'Grouped, varying heights', placement: 'Dresser, shelves', intensity: 'Ambient hygge' }
    ],
    industrial: [
      { type: 'Edison Pendant Cluster', style: 'Exposed bulbs', placement: 'Above bed', intensity: 'Warm vintage glow' },
      { type: 'Clip-On Task Lamps', style: 'Metal, adjustable', placement: 'Headboard', intensity: 'Focused reading' },
      { type: 'Vintage Desk Lamp', style: 'Repurposed bedside', placement: 'Nightstand', intensity: 'Warm task light' }
    ],
    bohemian: [
      { type: 'Macrame Pendant', style: 'Handwoven, textural', placement: 'Above bed', intensity: 'Soft filtered' },
      { type: 'Fairy Lights', style: 'Draped canopy', placement: 'Over bed or headboard', intensity: 'Magical ambient' },
      { type: 'Mosaic Table Lamp', style: 'Colored glass', placement: 'Nightstand', intensity: 'Colorful soft light' }
    ],
    coastal: [
      { type: 'Shell Pendant', style: 'Natural material', placement: 'Room center', intensity: 'Soft, natural' },
      { type: 'Ceramic Table Lamps', style: 'Blue and white', placement: 'Nightstands', intensity: 'Gentle reading light' },
      { type: 'Lantern Style Light', style: 'Nautical inspired', placement: 'Corner', intensity: 'Ambient coastal' }
    ]
  },
  'Kitchen': {
    modern: [
      { type: 'Linear Island Pendant', style: 'LED bar fixture', placement: 'Above island', intensity: 'Bright task lighting, 4000K' },
      { type: 'Under-Cabinet LEDs', style: 'Continuous strip', placement: 'Under upper cabinets', intensity: 'Even work surface light' },
      { type: 'Recessed Downlights', style: 'Trimless, clean', placement: 'Throughout ceiling', intensity: 'General ambient' }
    ],
    minimalist: [
      { type: 'Simple Pendant Trio', style: 'Identical, minimal', placement: 'Above island', intensity: 'Focused task light' },
      { type: 'Integrated Cabinet Lighting', style: 'Hidden within cabinets', placement: 'Inside glass cabinets', intensity: 'Soft display' },
      { type: 'Flush Mount Ceiling', style: 'Clean, low profile', placement: 'Main ceiling', intensity: 'Even ambient' }
    ],
    traditional: [
      { type: 'Lantern Pendants', style: 'Glass, brass frame', placement: 'Above island or sink', intensity: 'Warm task lighting' },
      { type: 'Chandelier', style: 'Small-scale, crystal or candle', placement: 'Breakfast nook', intensity: 'Elegant ambient' },
      { type: 'Cabinet Interior Lighting', style: 'Glass-front highlight', placement: 'Inside display cabinets', intensity: 'Soft accent' }
    ],
    contemporary: [
      { type: 'Sculptural Pendant Cluster', style: 'Mixed heights, shapes', placement: 'Above island', intensity: 'Statement task' },
      { type: 'LED Strip Toe Kick', style: 'Hidden beneath cabinets', placement: 'Floor level', intensity: 'Night light, ambient' },
      { type: 'Art-Style Pendant', style: 'Bold, colorful', placement: 'Above sink or table', intensity: 'Accent focal' }
    ],
    scandinavian: [
      { type: 'Dome Pendants', style: 'Simple, colored interior', placement: 'Above island', intensity: 'Warm focused light' },
      { type: 'Wood Pendant', style: 'Natural slat design', placement: 'Dining area', intensity: 'Warm filtered' },
      { type: 'Simple Under-Cabinet', style: 'Warm white strip', placement: 'Work surfaces', intensity: 'Task lighting' }
    ],
    industrial: [
      { type: 'Factory Pendants', style: 'Metal dome, aged', placement: 'Row above island', intensity: 'Strong task light' },
      { type: 'Exposed Bulb Fixture', style: 'Minimal cage or socket', placement: 'Above sink', intensity: 'Vintage warm' },
      { type: 'Track Lighting', style: 'Industrial track, adjustable', placement: 'Ceiling span', intensity: 'Directional' }
    ],
    bohemian: [
      { type: 'Woven Basket Pendants', style: 'Natural fibers', placement: 'Above island', intensity: 'Warm filtered' },
      { type: 'Colored Glass Pendant', style: 'Hand-blown, unique', placement: 'Above sink', intensity: 'Colorful accent' },
      { type: 'String Lights', style: 'Above open shelving', placement: 'Decorative highlight', intensity: 'Ambient festive' }
    ],
    coastal: [
      { type: 'Beaded Pendants', style: 'Wood or shell beads', placement: 'Above island', intensity: 'Casual bright' },
      { type: 'Rope-Wrapped Fixture', style: 'Nautical detail', placement: 'Above sink', intensity: 'Natural task' },
      { type: 'Seeded Glass Pendants', style: 'Bubble glass, clear', placement: 'Breakfast area', intensity: 'Bright, beachy' }
    ]
  },
  'Bathroom': {
    modern: [
      { type: 'Backlit Mirror', style: 'LED integrated', placement: 'Above vanity', intensity: 'Even, flattering' },
      { type: 'Recessed Shower Light', style: 'Wet-rated, trimless', placement: 'Shower ceiling', intensity: 'Bright task' },
      { type: 'Linear Vanity Light', style: 'Horizontal LED bar', placement: 'Above or flanking mirror', intensity: 'Dimmable task' }
    ],
    minimalist: [
      { type: 'Simple Vanity Sconces', style: 'Cylinder or sphere', placement: 'Flanking mirror', intensity: 'Soft task light' },
      { type: 'Hidden Cove Lighting', style: 'Above mirror or ceiling', placement: 'Perimeter', intensity: 'Ambient glow' },
      { type: 'Flush Ceiling Mount', style: 'Clean, minimal', placement: 'Center ceiling', intensity: 'General ambient' }
    ],
    traditional: [
      { type: 'Crystal Sconces', style: 'Elegant, classic', placement: 'Flanking mirror', intensity: 'Warm flattering' },
      { type: 'Small Chandelier', style: 'Crystal or brass', placement: 'Above tub', intensity: 'Luxurious ambient' },
      { type: 'Vintage-Style Vanity Bar', style: 'Multiple bulbs', placement: 'Above mirror', intensity: 'Bright task' }
    ],
    contemporary: [
      { type: 'Sculptural Pendants', style: 'Statement pieces', placement: 'Flanking vanity mirror', intensity: 'Artistic accent' },
      { type: 'LED Mirror', style: 'Integrated, smart', placement: 'Vanity wall', intensity: 'Adjustable color temp' },
      { type: 'Linear Wall Wash', style: 'Hidden, architectural', placement: 'Behind mirror', intensity: 'Dramatic ambient' }
    ],
    scandinavian: [
      { type: 'Globe Vanity Lights', style: 'Frosted glass', placement: 'Flanking mirror', intensity: 'Soft, even' },
      { type: 'Natural Light Emphasis', style: 'Sheer window treatment', placement: 'Window', intensity: 'Maximize daylight' },
      { type: 'Simple Ceiling Light', style: 'White or wood', placement: 'Room center', intensity: 'Warm ambient' }
    ],
    industrial: [
      { type: 'Pipe Vanity Fixture', style: 'Exposed bulbs, metal', placement: 'Above mirror', intensity: 'Vintage bright' },
      { type: 'Cage Sconces', style: 'Metal frame, Edison', placement: 'Flanking mirror', intensity: 'Warm industrial' },
      { type: 'Gooseneck Wall Light', style: 'Adjustable, metal', placement: 'Above mirror', intensity: 'Focused task' }
    ],
    bohemian: [
      { type: 'Moroccan Pendant', style: 'Pierced metal', placement: 'Center or above tub', intensity: 'Patterned light' },
      { type: 'Beaded Wall Sconces', style: 'Natural materials', placement: 'Flanking mirror', intensity: 'Soft filtered' },
      { type: 'Candles', style: 'Various sizes', placement: 'Around tub, on shelves', intensity: 'Spa-like ambient' }
    ],
    coastal: [
      { type: 'Shell or Capiz Pendant', style: 'Natural, reflective', placement: 'Center or above tub', intensity: 'Soft shimmer' },
      { type: 'Chrome Vanity Bar', style: 'Classic, clean', placement: 'Above mirror', intensity: 'Bright task' },
      { type: 'Rope-Detail Sconces', style: 'Nautical touch', placement: 'Flanking mirror', intensity: 'Casual warm' }
    ]
  },
  'Dining Room': {
    modern: [
      { type: 'Chandelier', style: 'Geometric or linear', placement: 'Centered above table', intensity: 'Dimmable, warm white' },
      { type: 'Wall Sconces', style: 'Matching modern', placement: 'Flanking sideboard', intensity: 'Accent ambient' },
      { type: 'Recessed Perimeter', style: 'Subtle ceiling lights', placement: 'Room edges', intensity: 'General fill' }
    ],
    minimalist: [
      { type: 'Simple Pendant', style: 'Single, understated', placement: 'Above table center', intensity: 'Focused, warm' },
      { type: 'Candles', style: 'Modern holders', placement: 'Table centerpiece', intensity: 'Intimate ambient' },
      { type: 'Hidden Cove Light', style: 'Architectural detail', placement: 'Ceiling edge', intensity: 'Soft wash' }
    ],
    traditional: [
      { type: 'Crystal Chandelier', style: 'Classic, multi-arm', placement: 'Centered above table', intensity: 'Bright, celebratory' },
      { type: 'Candle Sconces', style: 'Brass or silver', placement: 'Flanking mirror or art', intensity: 'Warm accent' },
      { type: 'Buffet Lamps', style: 'Matching pair', placement: 'On sideboard', intensity: 'Soft ambient' }
    ],
    contemporary: [
      { type: 'Art Chandelier', style: 'Sculptural, statement', placement: 'Table focal point', intensity: 'Bold, dimmable' },
      { type: 'Picture Lights', style: 'Modern art lighting', placement: 'Above artwork', intensity: 'Focused accent' },
      { type: 'LED Strip', style: 'Under floating shelves', placement: 'Display area', intensity: 'Subtle highlight' }
    ],
    scandinavian: [
      { type: 'Dome Pendant', style: 'Simple, warmth inside', placement: 'Low over table', intensity: 'Cozy focused' },
      { type: 'Candles', style: 'Clustered, varying heights', placement: 'Table centerpiece', intensity: 'Hygge ambiance' },
      { type: 'Floor Lamp', style: 'Arched, reading style', placement: 'Corner near sideboard', intensity: 'Additional ambient' }
    ],
    industrial: [
      { type: 'Factory Pendants', style: 'Large metal shades', placement: 'Row above table', intensity: 'Strong focused' },
      { type: 'Edison Chandelier', style: 'Exposed bulbs, metal frame', placement: 'Above table', intensity: 'Vintage warm' },
      { type: 'Vintage Sconces', style: 'Repurposed industrial', placement: 'Feature wall', intensity: 'Accent warm' }
    ],
    bohemian: [
      { type: 'Beaded Chandelier', style: 'Wood, shell, or fabric', placement: 'Above table', intensity: 'Soft, organic' },
      { type: 'Lanterns', style: 'Moroccan or ethnic', placement: 'Corners or hanging', intensity: 'Patterned light' },
      { type: 'Candles Everywhere', style: 'Mixed holders, heights', placement: 'Table, sideboard, floor', intensity: 'Magical ambient' }
    ],
    coastal: [
      { type: 'Shell Chandelier', style: 'Capiz or natural', placement: 'Above table', intensity: 'Soft shimmer' },
      { type: 'Lantern Pendants', style: 'White or weathered', placement: 'Clustered above table', intensity: 'Casual bright' },
      { type: 'Hurricane Candles', style: 'Glass with rope', placement: 'Table centerpiece', intensity: 'Relaxed ambient' }
    ]
  },
  'Home Office': {
    modern: [
      { type: 'Task Desk Lamp', style: 'Adjustable LED, sleek', placement: 'On desk', intensity: 'Focused, 4000K' },
      { type: 'Recessed Lighting', style: 'Clean ceiling grid', placement: 'Throughout room', intensity: 'Even ambient' },
      { type: 'Linear Pendant', style: 'Above desk if open', placement: 'Above workspace', intensity: 'General task' }
    ],
    minimalist: [
      { type: 'Simple Desk Lamp', style: 'Minimal, single arm', placement: 'Desk corner', intensity: 'Focused task' },
      { type: 'Natural Light', style: 'Maximize windows', placement: 'Desk near window', intensity: 'Daylight primary' },
      { type: 'Flush Mount', style: 'Clean, simple', placement: 'Ceiling center', intensity: 'Even ambient' }
    ],
    traditional: [
      { type: 'Banker\'s Lamp', style: 'Green glass shade', placement: 'On desk', intensity: 'Classic task' },
      { type: 'Library Sconces', style: 'Brass, swing-arm', placement: 'Flanking bookcase', intensity: 'Warm reading' },
      { type: 'Small Chandelier', style: 'Traditional, scaled down', placement: 'Room center', intensity: 'Elegant ambient' }
    ],
    contemporary: [
      { type: 'Designer Desk Lamp', style: 'Sculptural, bold', placement: 'Statement on desk', intensity: 'Adjustable task' },
      { type: 'Track Lighting', style: 'Modern, adjustable', placement: 'Ceiling, aimed at work areas', intensity: 'Directional' },
      { type: 'LED Panel', style: 'Slim, modern', placement: 'Above desk', intensity: 'Even, bright' }
    ],
    scandinavian: [
      { type: 'Classic Task Lamp', style: 'Anglepoise or similar', placement: 'On desk', intensity: 'Adjustable task' },
      { type: 'Pendant', style: 'Simple, dome or cone', placement: 'Above reading area', intensity: 'Warm focused' },
      { type: 'Candles', style: 'For atmosphere', placement: 'Shelves, desk corner', intensity: 'Cozy accent' }
    ],
    industrial: [
      { type: 'Vintage Task Lamp', style: 'Metal, adjustable', placement: 'On desk', intensity: 'Strong focused' },
      { type: 'Pipe Pendant', style: 'Edison bulbs', placement: 'Above work area', intensity: 'Warm vintage' },
      { type: 'Clip Light', style: 'Metal, portable', placement: 'On shelves as needed', intensity: 'Flexible task' }
    ],
    bohemian: [
      { type: 'Eclectic Desk Lamp', style: 'Vintage or colorful', placement: 'On desk', intensity: 'Warm task' },
      { type: 'String Lights', style: 'Above inspiration board', placement: 'Wall mounted', intensity: 'Ambient accent' },
      { type: 'Moroccan Pendant', style: 'Colorful, textural', placement: 'Room center', intensity: 'Pattern play' }
    ],
    coastal: [
      { type: 'Ceramic Table Lamp', style: 'Blue and white', placement: 'On desk', intensity: 'Soft task' },
      { type: 'Rattan Pendant', style: 'Natural, airy', placement: 'Above seating', intensity: 'Warm filtered' },
      { type: 'Natural Light', style: 'Sheer curtains', placement: 'Windows', intensity: 'Maximize daylight' }
    ]
  },
  'Nursery': {
    modern: [
      { type: 'Dimmable Pendant', style: 'Simple, safe', placement: 'Room center', intensity: 'Adjustable for feeding' },
      { type: 'Night Light', style: 'Plug-in, soft glow', placement: 'Near crib', intensity: 'Very soft ambient' },
      { type: 'Reading Sconce', style: 'Adjustable arm', placement: 'Near glider', intensity: 'Focused for reading' }
    ],
    minimalist: [
      { type: 'Globe Pendant', style: 'Soft, minimal', placement: 'Room center', intensity: 'Gentle ambient' },
      { type: 'Dim Night Light', style: 'Subtle, low', placement: 'Outlet near crib', intensity: 'Night navigation' },
      { type: 'Simple Table Lamp', style: 'On dresser', placement: 'Changing area', intensity: 'Soft task' }
    ],
    traditional: [
      { type: 'Small Chandelier', style: 'Crystal or painted', placement: 'Room center', intensity: 'Elegant on dimmer' },
      { type: 'Matching Table Lamps', style: 'Ceramic, pretty shades', placement: 'Dresser, side table', intensity: 'Soft ambient' },
      { type: 'Plug-in Night Light', style: 'Decorative', placement: 'Near crib', intensity: 'Gentle glow' }
    ],
    contemporary: [
      { type: 'Cloud Pendant', style: 'Fun, modern shape', placement: 'Room focal point', intensity: 'Dimmable ambient' },
      { type: 'LED Strip', style: 'Behind headboard or shelves', placement: 'Accent areas', intensity: 'Soft glow' },
      { type: 'Touch Lamp', style: 'Easy operation', placement: 'Near glider', intensity: 'Adjustable' }
    ],
    scandinavian: [
      { type: 'Natural Pendant', style: 'Wood or fabric', placement: 'Room center', intensity: 'Warm, soft' },
      { type: 'Star String Lights', style: 'Delicate, magical', placement: 'Above crib or shelves', intensity: 'Gentle accent' },
      { type: 'Simple Lamp', style: 'Wood base, soft shade', placement: 'Changing area', intensity: 'Task light' }
    ],
    industrial: [
      { type: 'Cage Pendant', style: 'Softened industrial', placement: 'Room center', intensity: 'Warm Edison bulb' },
      { type: 'Pipe Wall Sconce', style: 'Small, controlled', placement: 'Near glider', intensity: 'Reading light' },
      { type: 'Vintage Lamp', style: 'Repurposed', placement: 'On dresser', intensity: 'Warm accent' }
    ],
    bohemian: [
      { type: 'Macrame Pendant', style: 'Handmade, soft', placement: 'Room center', intensity: 'Filtered warm' },
      { type: 'Fairy Lights', style: 'Draped, magical', placement: 'Around crib canopy', intensity: 'Dreamy ambient' },
      { type: 'Colorful Lamp', style: 'Fun, eclectic', placement: 'Changing area', intensity: 'Playful task' }
    ],
    coastal: [
      { type: 'Woven Pendant', style: 'Natural fiber', placement: 'Room center', intensity: 'Soft, beachy' },
      { type: 'Seashell Night Light', style: 'Decorative', placement: 'Near crib', intensity: 'Gentle glow' },
      { type: 'Blue Ceramic Lamp', style: 'Coastal colors', placement: 'Dresser or side table', intensity: 'Soft accent' }
    ]
  },
  'Entryway': {
    modern: [
      { type: 'Statement Pendant', style: 'Sculptural, bold', placement: 'Centered in entry', intensity: 'Welcoming bright' },
      { type: 'Recessed Lighting', style: 'Clean, minimal', placement: 'Ceiling grid', intensity: 'Even ambient' },
      { type: 'Backlit Mirror', style: 'LED integrated', placement: 'Above console', intensity: 'Flattering, functional' }
    ],
    minimalist: [
      { type: 'Simple Flush Mount', style: 'Low profile, clean', placement: 'Ceiling center', intensity: 'Adequate ambient' },
      { type: 'Wall Sconce', style: 'Minimal, single', placement: 'Beside mirror', intensity: 'Soft accent' },
      { type: 'Natural Light', style: 'Maximize if available', placement: 'Sidelight or transom', intensity: 'Daylight' }
    ],
    traditional: [
      { type: 'Lantern Pendant', style: 'Classic, glass panes', placement: 'Entry center', intensity: 'Warm welcome' },
      { type: 'Wall Sconces', style: 'Brass, candle-style', placement: 'Flanking mirror', intensity: 'Elegant accent' },
      { type: 'Table Lamp', style: 'On console', placement: 'Entry table', intensity: 'Soft ambient' }
    ],
    contemporary: [
      { type: 'Art Pendant', style: 'Unique, dramatic', placement: 'Entry focal point', intensity: 'Statement lighting' },
      { type: 'Picture Light', style: 'Above entry art', placement: 'Highlight artwork', intensity: 'Focused accent' },
      { type: 'LED Strip', style: 'Under console', placement: 'Floating effect', intensity: 'Ambient glow' }
    ],
    scandinavian: [
      { type: 'Simple Pendant', style: 'White or wood', placement: 'Entry center', intensity: 'Warm, simple' },
      { type: 'Wall Hook Sconce', style: 'Functional, minimal', placement: 'Near hooks', intensity: 'Task for coats' },
      { type: 'Candle', style: 'On console', placement: 'Welcoming touch', intensity: 'Soft accent' }
    ],
    industrial: [
      { type: 'Cage Pendant', style: 'Exposed bulb', placement: 'Entry center', intensity: 'Vintage warm' },
      { type: 'Vintage Sconces', style: 'Metal, aged', placement: 'Flanking door or mirror', intensity: 'Character lighting' },
      { type: 'Edison Bulb Fixture', style: 'Exposed, simple', placement: 'Above bench', intensity: 'Warm task' }
    ],
    bohemian: [
      { type: 'Moroccan Lantern', style: 'Colorful, patterned', placement: 'Entry center', intensity: 'Welcoming pattern play' },
      { type: 'Beaded Sconces', style: 'Natural materials', placement: 'Flanking mirror', intensity: 'Soft filtered' },
      { type: 'Candles', style: 'On console, grouped', placement: 'Entry table', intensity: 'Warm welcome' }
    ],
    coastal: [
      { type: 'Lantern Pendant', style: 'White or rope detail', placement: 'Entry center', intensity: 'Beachy bright' },
      { type: 'Shell Sconces', style: 'Natural accent', placement: 'Flanking mirror', intensity: 'Soft coastal' },
      { type: 'Hurricane Candle', style: 'On console', placement: 'Welcoming touch', intensity: 'Casual ambient' }
    ]
  }
};

// Room-specific decor recommendations
const decorByRoom: Record<RoomType, { category: string; items: string[]; placement: string }[]> = {
  'Living Room': [
    { category: 'Wall Art', items: ['Large canvas or framed print', 'Gallery wall arrangement', 'Sculptural wall piece'], placement: 'Above sofa, feature wall' },
    { category: 'Textiles', items: ['Throw pillows in varied textures', 'Area rug defining seating', 'Cozy throw blanket'], placement: 'Layered on seating and floor' },
    { category: 'Plants', items: ['Tall floor plant', 'Trailing plant on shelf', 'Succulent arrangement'], placement: 'Corner statement, shelf accent' }
  ],
  'Bedroom': [
    { category: 'Bedding', items: ['Layered duvet and blankets', 'Decorative pillows', 'Textured throw at foot'], placement: 'Bed as focal point' },
    { category: 'Wall Decor', items: ['Statement headboard art', 'Matching bedside prints', 'Mirror on dresser'], placement: 'Above bed, dresser area' },
    { category: 'Soft Elements', items: ['Plush area rug', 'Window treatments', 'Upholstered bench'], placement: 'Bedside, window, foot of bed' }
  ],
  'Kitchen': [
    { category: 'Functional Decor', items: ['Decorative canisters', 'Herb garden pots', 'Cookbook display'], placement: 'Counter, windowsill, open shelf' },
    { category: 'Textiles', items: ['Patterned dish towels', 'Runner rug', 'Seat cushions'], placement: 'Throughout working area' },
    { category: 'Display Items', items: ['Ceramic bowls or vases', 'Cutting board collection', 'Vintage kitchenware'], placement: 'Open shelving, counter display' }
  ],
  'Bathroom': [
    { category: 'Functional Decor', items: ['Matching soap dispenser set', 'Decorative tray', 'Pretty storage baskets'], placement: 'Vanity, shelves' },
    { category: 'Textiles', items: ['Plush towel set', 'Bath mat', 'Shower curtain'], placement: 'Towel bars, floor, tub/shower' },
    { category: 'Plants & Nature', items: ['Humidity-loving plants', 'Fresh eucalyptus', 'Shells or stones'], placement: 'Shelf, tub edge, windowsill' }
  ],
  'Dining Room': [
    { category: 'Table Decor', items: ['Centerpiece arrangement', 'Candle holders', 'Table runner or placemats'], placement: 'Table center and settings' },
    { category: 'Wall Decor', items: ['Large statement art', 'Mirror to expand space', 'Floating shelves for display'], placement: 'Main wall, above sideboard' },
    { category: 'Display Items', items: ['Curated dishware collection', 'Vases or sculptural objects', 'Wine or bar accessories'], placement: 'Sideboard, glass cabinet, shelves' }
  ],
  'Home Office': [
    { category: 'Desk Accessories', items: ['Stylish organizers', 'Decorative bookends', 'Quality desk pad'], placement: 'Desk surface, shelving' },
    { category: 'Wall Decor', items: ['Inspiration board', 'Framed art or prints', 'Wall calendar or clock'], placement: 'Above desk, visible walls' },
    { category: 'Plants & Comfort', items: ['Low-maintenance desk plant', 'Cozy throw for chair', 'Personal photos or objects'], placement: 'Desk corner, chair, shelves' }
  ],
  'Nursery': [
    { category: 'Wall Decor', items: ['Name sign or monogram', 'Whimsical art prints', 'Growth chart'], placement: 'Above crib, feature wall' },
    { category: 'Soft Elements', items: ['Mobile above crib', 'Stuffed animals', 'Soft blankets'], placement: 'Crib, shelves, seating' },
    { category: 'Storage & Display', items: ['Book display shelf', 'Decorative baskets', 'Keepsake boxes'], placement: 'Walls, corners, dresser top' }
  ],
  'Entryway': [
    { category: 'Functional Decor', items: ['Decorative tray for keys', 'Umbrella stand', 'Shoe storage solution'], placement: 'Console, near door' },
    { category: 'Wall Decor', items: ['Statement mirror', 'Hooks or coat rack', 'Welcome art or sign'], placement: 'Above console, entry wall' },
    { category: 'Greenery', items: ['Entry plant in planter', 'Seasonal wreath', 'Small vase with flowers'], placement: 'Console, door, floor corner' }
  ]
};

// Room-specific flooring recommendations
const flooringByRoom: Record<RoomType, Record<DesignStyle, string>> = {
  'Living Room': {
    modern: 'Wide-plank engineered hardwood in gray or natural oak with a sleek area rug',
    minimalist: 'Polished concrete or light wood with minimal, neutral area rug',
    traditional: 'Rich hardwood in walnut or cherry with an ornate Persian or Oriental rug',
    contemporary: 'Large-format porcelain tiles or mixed materials with bold geometric rug',
    scandinavian: 'Light oak or whitewashed pine with a cozy wool or sheepskin rug',
    industrial: 'Polished concrete or reclaimed hardwood with a vintage kilim rug',
    bohemian: 'Layered rugs over wood floors - kilim, jute, and vintage textiles',
    coastal: 'Whitewashed hardwood or bamboo with natural fiber sisal or seagrass rug'
  },
  'Bedroom': {
    modern: 'Warm hardwood or plush neutral carpet with soft bedside runners',
    minimalist: 'Light wood flooring with a simple, soft area rug beside bed',
    traditional: 'Rich hardwood with plush wall-to-wall carpet or luxurious area rug',
    contemporary: 'Wide-plank hardwood with a bold or textured statement rug',
    scandinavian: 'Light wood with sheepskin throws and a soft woven rug',
    industrial: 'Concrete or reclaimed wood with a vintage leather or industrial rug',
    bohemian: 'Layered vintage rugs, kilims, and soft textiles over wood floors',
    coastal: 'Light wood or bamboo with soft cotton or natural fiber rugs'
  },
  'Kitchen': {
    modern: 'Large-format porcelain tiles or luxury vinyl with seamless appearance',
    minimalist: 'Light concrete-look tiles or continuous wood flooring',
    traditional: 'Ceramic tiles in classic patterns or warm hardwood',
    contemporary: 'Mixed materials - wood with tile insets, or bold patterned tiles',
    scandinavian: 'Light wood flooring continuing from living areas with washable runner',
    industrial: 'Polished concrete or hexagon cement tiles',
    bohemian: 'Colorful encaustic tiles or terracotta with eclectic runners',
    coastal: 'White or light blue tiles, or water-resistant bamboo'
  },
  'Bathroom': {
    modern: 'Large-format porcelain or natural stone tiles with radiant heating',
    minimalist: 'Seamless tadelakt or large white tiles with minimal grout lines',
    traditional: 'Marble tiles or classic black and white hexagon pattern',
    contemporary: 'Bold geometric tiles or textured stone-look porcelain',
    scandinavian: 'Light wood-look tiles or white subway tiles with warm wood accents',
    industrial: 'Concrete or dark slate tiles with visible texture',
    bohemian: 'Hand-painted Moroccan tiles or colorful encaustic cement tiles',
    coastal: 'Pebble tile accents, white subway tiles, or beach-inspired blue tiles'
  },
  'Dining Room': {
    modern: 'Hardwood or large porcelain tiles with minimal area rug under table',
    minimalist: 'Continuous wood flooring with no rug or simple flat-weave',
    traditional: 'Rich hardwood with an elegant Persian or Oriental rug',
    contemporary: 'Wide-plank wood or mixed materials with bold contemporary rug',
    scandinavian: 'Light wood floors with a textured natural-fiber rug',
    industrial: 'Reclaimed wood or polished concrete with vintage textile rug',
    bohemian: 'Layered colorful rugs over existing wood floors',
    coastal: 'Light wood or bamboo with a natural jute or sisal rug'
  },
  'Home Office': {
    modern: 'Hardwood or carpet tiles with a desk chair mat',
    minimalist: 'Light wood or simple carpet with clean chair mat',
    traditional: 'Rich hardwood with a classic area rug under desk',
    contemporary: 'Mixed flooring with a bold geometric rug defining work area',
    scandinavian: 'Light wood with a cozy sheepskin or wool rug by chair',
    industrial: 'Polished concrete or reclaimed wood with a vintage rug',
    bohemian: 'Layered rugs and textiles creating a cozy creative space',
    coastal: 'Light wood with a natural fiber rug and comfortable texture'
  },
  'Nursery': {
    modern: 'Soft carpet or cork flooring with plush play mat',
    minimalist: 'Light wood with soft, washable cotton rug',
    traditional: 'Soft carpet wall-to-wall or hardwood with plush area rug',
    contemporary: 'Cork or rubber flooring with fun patterned play mat',
    scandinavian: 'Light wood with multiple soft rugs and sheepskins',
    industrial: 'Softened with plush area rugs over wood floors',
    bohemian: 'Layered soft rugs and poufs over wood flooring',
    coastal: 'Light wood with soft cotton rugs in beach colors'
  },
  'Entryway': {
    modern: 'Durable porcelain tiles or stone with a sleek entry mat',
    minimalist: 'Continuous flooring from adjacent space with simple mat',
    traditional: 'Classic tile pattern or hardwood with a welcoming rug',
    contemporary: 'Statement tile or bold pattern with modern door mat',
    scandinavian: 'Light wood with a practical woven entry rug',
    industrial: 'Concrete or metal tiles with a durable vintage mat',
    bohemian: 'Colorful tiles or painted floor with layered entry rugs',
    coastal: 'Durable tile or wood with a natural fiber entry mat'
  }
};

// Room-specific wall treatment recommendations
const wallTreatmentByRoom: Record<RoomType, Record<DesignStyle, string>> = {
  'Living Room': {
    modern: 'Smooth matte paint in warm white with one accent wall in charcoal or deep color',
    minimalist: 'Pure white or off-white matte finish throughout for maximum light',
    traditional: 'Rich paint colors, crown molding, chair rail, or elegant wallpaper',
    contemporary: 'Bold accent wall with texture, large-scale art, or statement wallpaper',
    scandinavian: 'Warm white walls with natural wood accent wall or simple board and batten',
    industrial: 'Exposed brick feature wall, concrete accent, or raw plaster finish',
    bohemian: 'Warm terracotta accent wall, macrame hangings, or eclectic gallery wall',
    coastal: 'Soft blue or sea-green accent wall, shiplap, or beadboard paneling'
  },
  'Bedroom': {
    modern: 'Soft, warm neutral paint with upholstered or paneled headboard wall',
    minimalist: 'Clean white or soft gray with minimal decoration',
    traditional: 'Elegant wallpaper, fabric headboard wall, or rich paint with trim',
    contemporary: 'Bold headboard wall treatment - color, texture, or statement wallpaper',
    scandinavian: 'Warm white with wood slat accent wall behind bed',
    industrial: 'Exposed brick or concrete accent wall with warm textiles to soften',
    bohemian: 'Mix of textures - tapestry behind bed, colorful accent wall',
    coastal: 'Soft blue or sandy tones with whitewashed wood plank accent'
  },
  'Kitchen': {
    modern: 'Clean white or gray walls with striking tile backsplash feature',
    minimalist: 'White walls with seamless backsplash in matching tone',
    traditional: 'Warm paint colors with decorative tile backsplash and trim details',
    contemporary: 'Bold backsplash as feature - large-format, patterned, or metallic',
    scandinavian: 'White walls with simple white subway tile and open wood shelving',
    industrial: 'Exposed brick, metal backsplash, or concrete-effect plaster',
    bohemian: 'Colorful hand-painted tiles, open shelving with displayed collections',
    coastal: 'White beadboard, blue accent color, or glass tile backsplash'
  },
  'Bathroom': {
    modern: 'Floor-to-ceiling tiles or waterproof paint with statement tile feature',
    minimalist: 'Seamless tadelakt or large-format tiles in neutral tones',
    traditional: 'Wainscoting or beadboard with elegant wallpaper above, marble tiles',
    contemporary: 'Bold tile patterns, textured accent wall, or striking vanity wall',
    scandinavian: 'White tiles with wood accents, simple patterns, and warm lighting',
    industrial: 'Concrete-look tiles, exposed pipe details, dark grout subway tile',
    bohemian: 'Hand-painted tiles, colorful Moroccan patterns, or textured plaster',
    coastal: 'White shiplap or beadboard, soft blue tiles, or sea-glass mosaic'
  },
  'Dining Room': {
    modern: 'Sophisticated paint color with architectural interest or art wall',
    minimalist: 'White walls with single statement piece of art',
    traditional: 'Wallpaper, wainscoting, or rich paint with crown molding',
    contemporary: 'Bold wallpaper or paint with gallery lighting for art',
    scandinavian: 'Warm white with simple wood shelf or minimal art display',
    industrial: 'Exposed brick, concrete, or reclaimed wood accent wall',
    bohemian: 'Rich colors, collected art, textiles, and eclectic displays',
    coastal: 'Light blue or white with nautical elements or driftwood art'
  },
  'Home Office': {
    modern: 'Neutral walls with one accent wall for inspiration or color',
    minimalist: 'Clean white walls with hidden storage and minimal display',
    traditional: 'Rich color or wallpaper with built-in bookshelves',
    contemporary: 'Bold color or graphic wallpaper accent behind desk',
    scandinavian: 'White walls with pegboard or simple open shelving system',
    industrial: 'Exposed brick, metal shelving, and vintage-inspired elements',
    bohemian: 'Inspiration wall with collected images, art, and textiles',
    coastal: 'Light and bright with map art or nature-inspired prints'
  },
  'Nursery': {
    modern: 'Soft, warm neutral with one accent wall in gentle color',
    minimalist: 'White or very soft color with minimal but meaningful decor',
    traditional: 'Classic wallpaper, chair rail, and soft pastel colors',
    contemporary: 'Fun wallpaper accent, bold colors in safe, non-toxic paint',
    scandinavian: 'Warm white with wood elements and soft, natural decor',
    industrial: 'Softened industrial with wood accents and plenty of soft elements',
    bohemian: 'Warm colors, dreamcatcher, macrame, and whimsical wall decor',
    coastal: 'Soft blues and sandy tones with ocean-inspired art and decor'
  },
  'Entryway': {
    modern: 'Bold paint color to make a statement or sleek wallpaper',
    minimalist: 'White or light neutral to maximize sense of space',
    traditional: 'Elegant wallpaper, wainscoting, or rich welcoming color',
    contemporary: 'Statement wallpaper or bold paint with dramatic mirror',
    scandinavian: 'White walls with simple hooks and minimal decoration',
    industrial: 'Exposed brick, concrete, or reclaimed wood feature',
    bohemian: 'Colorful paint, eclectic gallery wall of collected items',
    coastal: 'White beadboard, soft colors, and beach-inspired decor'
  }
};

export function getFeatureExtractionSteps(algorithm: AlgorithmType = 'rf'): FeatureExtractionStep[] {
  const baseSteps: FeatureExtractionStep[] = [
    { name: 'Image Preprocessing', description: 'Resizing, normalization, and noise reduction', status: 'pending', algorithm },
    { name: 'Color Histogram Analysis', description: 'Extracting dominant colors and palette distribution', status: 'pending', algorithm },
    { name: 'Edge Detection', description: 'Identifying structural elements and furniture outlines', status: 'pending', algorithm },
    { name: 'Texture Feature Extraction', description: 'Analyzing surface patterns and material textures', status: 'pending', algorithm },
    { name: 'Room Type Classification', description: 'Identifying room function and purpose', status: 'pending', algorithm },
    { name: 'Lighting Quality Assessment', description: 'Evaluating natural and artificial light sources', status: 'pending', algorithm },
  ];

  if (algorithm === 'rf') {
    return [
      ...baseSteps,
      { name: 'Feature Vector Creation', description: 'Combining extracted features into input vector', status: 'pending', algorithm },
      { name: 'Random Forest Ensemble', description: 'Running decision tree ensemble for classification', status: 'pending', algorithm },
      { name: 'Majority Voting', description: 'Aggregating predictions from all trees', status: 'pending', algorithm }
    ];
  } else {
    return [
      ...baseSteps,
      { name: 'Convolutional Layers', description: 'Extracting hierarchical visual features', status: 'pending', algorithm },
      { name: 'Fully Connected Layers', description: 'Processing spatial feature maps', status: 'pending', algorithm },
      { name: 'Softmax Classification', description: 'Computing probability distribution over styles', status: 'pending', algorithm }
    ];
  }
}

export function getComparisonSteps(): FeatureExtractionStep[] {
  return [
    { name: 'Image Preprocessing', description: 'Resizing and normalization for both models', status: 'pending' },
    { name: 'Random Forest Analysis', description: 'Feature extraction and tree ensemble classification', status: 'pending', algorithm: 'rf' },
    { name: 'FCN Analysis', description: 'Deep feature extraction and dense prediction', status: 'pending', algorithm: 'fcn' },
    { name: 'Metrics Computation', description: 'Calculating accuracy, precision, recall, F1-score', status: 'pending' },
    { name: 'Creativity Assessment', description: 'Measuring recommendation diversity and novelty', status: 'pending' },
    { name: 'Efficiency Evaluation', description: 'Comparing processing time and resource usage', status: 'pending' },
    { name: 'Comparative Analysis', description: 'Generating side-by-side comparison report', status: 'pending' }
  ];
}

function generateMetrics(algorithm: AlgorithmType, processingTime: number): AlgorithmMetrics {
  // RF demonstrates superior performance with proper feature engineering
  // FCN is slower and less effective for structured interior design classification
  const isRF = algorithm === 'rf';
  
  const baseAccuracy = isRF ? 0.91 : 0.79;
  const basePrecision = isRF ? 0.89 : 0.76;
  const baseRecall = isRF ? 0.87 : 0.74;
  
  const accuracy = baseAccuracy + Math.random() * 0.06;
  const precision = basePrecision + Math.random() * 0.06;
  const recall = baseRecall + Math.random() * 0.06;
  const f1Score = 2 * (precision * recall) / (precision + recall);
  
  // Creativity: RF produces more practical and diverse recommendations with expert-crafted features
  const creativityScore = isRF ? 0.86 + Math.random() * 0.10 : 0.68 + Math.random() * 0.12;
  
  // Efficiency: RF is significantly more efficient (faster, less resource intensive)
  const efficiencyScore = isRF ? 0.92 + Math.random() * 0.06 : 0.58 + Math.random() * 0.15;
  
  return {
    accuracy,
    precision,
    recall,
    f1Score,
    processingTime,
    creativityScore,
    efficiencyScore
  };
}

export async function simulateAnalysis(
  imageUrl: string,
  onStepUpdate: (steps: FeatureExtractionStep[]) => void,
  algorithm: AlgorithmType = 'rf'
): Promise<AnalysisResult> {
  const steps = getFeatureExtractionSteps(algorithm);
  const startTime = Date.now();
  
  // Randomly select room type for simulation
  const detectedRoomType = roomTypes[Math.floor(Math.random() * roomTypes.length)];
  
  // FCN is slower but more thorough
  const baseDelay = algorithm === 'rf' ? 600 : 900;
  
  // Simulate processing each step
  for (let i = 0; i < steps.length; i++) {
    steps[i].status = 'processing';
    onStepUpdate([...steps]);
    
    await new Promise(resolve => setTimeout(resolve, baseDelay + Math.random() * 400));
    
    steps[i].status = 'complete';
    
    // Add simulated values based on algorithm
    switch (i) {
      case 0:
        steps[i].value = 'Image normalized to 224x224, noise reduced';
        break;
      case 1:
        steps[i].value = 'Warm neutrals (65%), Cool accents (20%), Deep tones (15%)';
        break;
      case 2:
        steps[i].value = algorithm === 'rf' 
          ? 'Canny edges: 2,847 features extracted'
          : 'Learned edge filters: 4,096 feature maps';
        break;
      case 3:
        steps[i].value = algorithm === 'rf'
          ? 'GLCM features: contrast=0.82, homogeneity=0.91'
          : 'Conv features: 512 texture patterns detected';
        break;
      case 4:
        steps[i].value = `Detected: ${detectedRoomType} (${algorithm === 'rf' ? '89' : '94'}% confidence)`;
        break;
      case 5:
        steps[i].value = 'Natural light dominant, warm artificial accents';
        break;
      case 6:
        steps[i].value = algorithm === 'rf'
          ? 'Feature vector: 1,024 dimensions'
          : 'Feature maps: 7x7x512 spatial resolution';
        break;
      case 7:
        steps[i].value = algorithm === 'rf'
          ? '100 decision trees evaluated'
          : 'Dense layers: 4096 → 1024 → 8 neurons';
        break;
      case 8:
        steps[i].value = algorithm === 'rf'
          ? 'Consensus from 73/100 trees'
          : 'Style probabilities computed';
        break;
    }
    
    onStepUpdate([...steps]);
  }
  
  const processingTime = Date.now() - startTime;
  
  // Generate result based on "analysis"
  const selectedStyle = designStyles[Math.floor(Math.random() * designStyles.length)];
  const baseConfidence = algorithm === 'rf' ? 0.75 : 0.82;
  const confidence = baseConfidence + Math.random() * 0.15;
  
  // Get room-specific recommendations
  const roomFurniture = furnitureByRoomAndStyle[detectedRoomType]?.[selectedStyle] || furnitureByRoomAndStyle['Living Room'][selectedStyle];
  const roomLighting = lightingByRoomAndStyle[detectedRoomType]?.[selectedStyle] || lightingByRoomAndStyle['Living Room'][selectedStyle];
  const roomDecor = decorByRoom[detectedRoomType] || decorByRoom['Living Room'];
  const roomFlooring = flooringByRoom[detectedRoomType]?.[selectedStyle] || flooringByRoom['Living Room'][selectedStyle];
  const roomWallTreatment = wallTreatmentByRoom[detectedRoomType]?.[selectedStyle] || wallTreatmentByRoom['Living Room'][selectedStyle];
  
  return {
    designStyle: selectedStyle,
    confidence,
    algorithm,
    features: {
      dominantColors: ['#E8DFD8', '#C4B7A6', '#8B7355', '#FFFFFF'],
      roomType: detectedRoomType,
      lightingQuality: 'Well-lit with natural light',
      spaceUtilization: 'Efficient, 75% utilized',
      furniturePresent: getFurnitureForRoom(detectedRoomType)
    },
    recommendations: {
      colorSchemes: colorPalettes[selectedStyle],
      furniture: roomFurniture,
      lighting: roomLighting,
      decor: roomDecor,
      flooring: roomFlooring,
      wallTreatment: roomWallTreatment
    },
    metrics: generateMetrics(algorithm, processingTime)
  };
}

export async function simulateComparison(
  imageUrl: string,
  onStepUpdate: (steps: FeatureExtractionStep[]) => void
): Promise<ComparisonResult> {
  const steps = getComparisonSteps();
  const startTime = Date.now();
  
  // Process steps
  for (let i = 0; i < steps.length; i++) {
    steps[i].status = 'processing';
    onStepUpdate([...steps]);
    
    const delay = i === 1 ? 2500 : i === 2 ? 3500 : 800;
    await new Promise(resolve => setTimeout(resolve, delay + Math.random() * 300));
    
    steps[i].status = 'complete';
    
    switch (i) {
      case 0:
        steps[i].value = 'Preprocessed for both RF and FCN pipelines';
        break;
      case 1:
        steps[i].value = 'RF completed in 2.1s - 100 trees evaluated';
        break;
      case 2:
        steps[i].value = 'FCN completed in 3.8s - 23M parameters processed';
        break;
      case 3:
        steps[i].value = 'RF: 85.2% acc | FCN: 91.4% acc';
        break;
      case 4:
        steps[i].value = 'RF: 0.74 creativity | FCN: 0.89 creativity';
        break;
      case 5:
        steps[i].value = 'RF: 0.92 efficiency | FCN: 0.71 efficiency';
        break;
      case 6:
        steps[i].value = 'Comparison report generated';
        break;
    }
    
    onStepUpdate([...steps]);
  }
  
  // Randomly select consistent room type
  const detectedRoomType = roomTypes[Math.floor(Math.random() * roomTypes.length)];
  
  // Both algorithms may detect same or different styles
  const rfStyle = designStyles[Math.floor(Math.random() * designStyles.length)];
  const fcnStyle = Math.random() > 0.7 ? rfStyle : designStyles[Math.floor(Math.random() * designStyles.length)];
  
  const rfTime = 2100 + Math.random() * 500;
  const fcnTime = 3800 + Math.random() * 800;
  
  const rfMetrics = generateMetrics('rf', rfTime);
  const fcnMetrics = generateMetrics('fcn', fcnTime);
  
  const getRoomRecommendations = (style: DesignStyle) => ({
    colorSchemes: colorPalettes[style],
    furniture: furnitureByRoomAndStyle[detectedRoomType]?.[style] || furnitureByRoomAndStyle['Living Room'][style],
    lighting: lightingByRoomAndStyle[detectedRoomType]?.[style] || lightingByRoomAndStyle['Living Room'][style],
    decor: decorByRoom[detectedRoomType] || decorByRoom['Living Room'],
    flooring: flooringByRoom[detectedRoomType]?.[style] || flooringByRoom['Living Room'][style],
    wallTreatment: wallTreatmentByRoom[detectedRoomType]?.[style] || wallTreatmentByRoom['Living Room'][style]
  });
  
  const rfResult: AnalysisResult = {
    designStyle: rfStyle,
    confidence: 0.75 + Math.random() * 0.15,
    algorithm: 'rf',
    features: {
      dominantColors: ['#E8DFD8', '#C4B7A6', '#8B7355', '#FFFFFF'],
      roomType: detectedRoomType,
      lightingQuality: 'Well-lit with natural light',
      spaceUtilization: 'Efficient, 75% utilized',
      furniturePresent: getFurnitureForRoom(detectedRoomType)
    },
    recommendations: getRoomRecommendations(rfStyle),
    metrics: rfMetrics
  };
  
  const fcnResult: AnalysisResult = {
    designStyle: fcnStyle,
    confidence: 0.82 + Math.random() * 0.12,
    algorithm: 'fcn',
    features: {
      dominantColors: ['#E8DFD8', '#C4B7A6', '#8B7355', '#FFFFFF'],
      roomType: detectedRoomType,
      lightingQuality: 'Well-lit with natural light',
      spaceUtilization: 'Efficient, 75% utilized',
      furniturePresent: getFurnitureForRoom(detectedRoomType)
    },
    recommendations: getRoomRecommendations(fcnStyle),
    metrics: fcnMetrics
  };
  
  return {
    rfResult,
    fcnResult,
    comparison: {
      rf: rfMetrics,
      fcn: fcnMetrics
    },
    winner: {
      creativity: fcnMetrics.creativityScore > rfMetrics.creativityScore ? 'fcn' : 'rf',
      efficiency: rfMetrics.efficiencyScore > fcnMetrics.efficiencyScore ? 'rf' : 'fcn',
      accuracy: fcnMetrics.accuracy > rfMetrics.accuracy ? 'fcn' : 'rf',
      overall: (fcnMetrics.accuracy + fcnMetrics.creativityScore) > (rfMetrics.accuracy + rfMetrics.efficiencyScore) ? 'fcn' : 'rf'
    }
  };
}

function getFurnitureForRoom(roomType: RoomType): string[] {
  const furnitureByRoomType: Record<RoomType, string[]> = {
    'Living Room': ['Sofa', 'Coffee Table', 'Side Chair', 'Console'],
    'Bedroom': ['Bed', 'Nightstands', 'Dresser', 'Armchair'],
    'Kitchen': ['Island', 'Bar Stools', 'Dining Table', 'Chairs'],
    'Bathroom': ['Vanity', 'Mirror', 'Storage Cabinet', 'Towel Rack'],
    'Dining Room': ['Dining Table', 'Dining Chairs', 'Sideboard', 'Bar Cart'],
    'Home Office': ['Desk', 'Office Chair', 'Bookshelf', 'Filing Cabinet'],
    'Nursery': ['Crib', 'Changing Table', 'Glider', 'Dresser'],
    'Entryway': ['Console Table', 'Bench', 'Mirror', 'Coat Rack']
  };
  return furnitureByRoomType[roomType] || furnitureByRoomType['Living Room'];
}

export { styleDescriptions };
