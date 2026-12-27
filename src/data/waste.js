const w=(name,about,steps,disposal,impact,mistake)=>({name,about,steps,disposal,impact,mistake});
export const waste={
plastic:w('Plastic','Bottles, tubs and containers.',['Empty and rinse','Check the resin code and local rules'],'Dry recycling, if your area accepts this type.','Recycling reduces demand for new fossil-based plastic.','Bagging recyclables in plastic bags.'),
paper:w('Paper','Newspaper, office paper and envelopes.',['Keep it dry','Remove plastic sleeves'],'Paper or dry recycling.','Recovered fibre reduces the need for virgin pulp.','Adding greasy or wet paper.'),
cardboard:w('Cardboard','Shipping and packaging boxes.',['Flatten boxes','Remove packing material'],'Cardboard or dry recycling.','Fibres can be reused several times.','Recycling food-soaked boxes.'),
glass:w('Glass','Jars and bottles.',['Empty and rinse','Keep broken glass wrapped and separate'],'Glass bank or dry recycling.','Glass can be remelted repeatedly.','Mixing in ceramics or mirrors.'),
metal:w('Metal','Cans, tins and clean foil.',['Rinse cans','Avoid pressurised containers unless accepted'],'Metal or dry recycling.','Recycling aluminium saves much of the energy of primary production.','Throwing batteries in with cans.'),
organic:w('Organic','Food scraps and garden waste.',['Remove packaging','Compost or use wet waste collection'],'Wet waste or composting.','Composting keeps material out of landfill, where it can emit methane.','Including plastic-lined items.'),
trash:w('Trash','Items that cannot be recovered locally.',['Check for reuse first','Keep hazardous items out'],'General waste.','Reducing this stream lowers landfill volume.','Putting e-waste or medicines here.')};
export const categories=Object.keys(waste);
