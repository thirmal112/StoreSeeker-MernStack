// Basic graph structure for the mall
export const mallMapData = {
    nodes: [
        { id: 'entrance', x: 400, y: 750, label: 'Main Entrance', type: 'entrance' },
        { id: 'hub_central', x: 400, y: 400, label: 'Central Hub', type: 'hub' },
        { id: 'hub_north', x: 400, y: 100, label: 'North Atrium', type: 'hub' },
        { id: 'hub_west', x: 100, y: 400, label: 'West Wing', type: 'hub' },
        { id: 'hub_east', x: 700, y: 400, label: 'East Wing', type: 'hub' },
        { id: 'corridor_1', x: 400, y: 600, label: 'Main Corridor', type: 'corridor' },
        { id: 'corridor_2', x: 250, y: 400, label: 'West Corridor', type: 'corridor' },
        { id: 'corridor_3', x: 550, y: 400, label: 'East Corridor', type: 'corridor' },
        { id: 'elevator_main', x: 450, y: 350, label: 'Main Elevator', type: 'elevator' },
        { id: 'restroom_central', x: 350, y: 350, label: 'Restrooms', type: 'service' }
    ],
    edges: [
        { from: 'entrance', to: 'corridor_1' },
        { from: 'corridor_1', to: 'hub_central' },
        { from: 'hub_central', to: 'corridor_2' },
        { from: 'col_2', to: 'hub_west' }, // visual fix: corridor_2 -> hub_west
        { from: 'corridor_2', to: 'hub_west' },
        { from: 'hub_central', to: 'corridor_3' },
        { from: 'corridor_3', to: 'hub_east' },
        { from: 'hub_central', to: 'hub_north' },
        { from: 'hub_central', to: 'elevator_main' },
        { from: 'hub_central', to: 'restroom_central' }
    ]
};
