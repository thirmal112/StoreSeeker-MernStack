import React, { useState, useEffect, useCallback } from 'react';
import { mallMapData } from '../data/mallMapData';

const IndoorNavigation = ({ onBack, mall, targetStoreName }) => {
    const [nodes, setNodes] = useState(mallMapData.nodes);
    const [edges, setEdges] = useState(mallMapData.edges);
    const [startNode, setStartNode] = useState('entrance');
    const [endNode, setEndNode] = useState(null);
    const [path, setPath] = useState([]);
    const [isSimulating, setIsSimulating] = useState(false);
    const [walkerPos, setWalkerPos] = useState({ x: 0, y: 0 });
    const [instructions, setInstructions] = useState([]);

    // Merge mall stalls into the graph
    useEffect(() => {
        if (mall && mall.stalls) {
            const newNodes = [...mallMapData.nodes];
            const newEdges = [...mallMapData.edges];
            let foundTargetId = null;

            mall.stalls.forEach((stall, index) => {
                // Determine coordinates. Ideally these come from backend (mapX, mapY).
                // Use explicit check against undefined to support 0 coordinate values.
                let stallX = (stall.mapX !== undefined && stall.mapX !== null) ? stall.mapX * 800 : undefined;
                let stallY = (stall.mapY !== undefined && stall.mapY !== null) ? stall.mapY * 800 : undefined;

                if (stallX === undefined || stallY === undefined) {
                    // Auto-distribute based on index/section if coords missing
                    // This is a heuristic for demo purposes
                    const angle = (index / mall.stalls.length) * 2 * Math.PI;
                    stallX = 400 + Math.cos(angle) * 300;
                    stallY = 400 + Math.sin(angle) * 300;
                }

                if (typeof stallX === 'number' && typeof stallY === 'number') {
                    const nodeId = `stall_${index}`;

                    // Add node
                    newNodes.push({
                        id: nodeId,
                        x: stallX,
                        y: stallY,
                        label: stall.name,
                        type: 'store'
                    });

                    // Check if this is the target
                    if (targetStoreName && stall.name === targetStoreName) {
                        foundTargetId = nodeId;
                    }

                    // Find nearest connector/hub to connect to
                    let nearest = null;
                    let minDist = Infinity;
                    mallMapData.nodes.forEach(n => {
                        const dx = n.x - stallX;
                        const dy = n.y - stallY;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist < minDist) {
                            minDist = dist;
                            nearest = n.id;
                        }
                    });

                    if (nearest) {
                        newEdges.push({ from: nearest, to: nodeId });
                        newEdges.push({ from: nodeId, to: nearest }); // Bidirectional
                    }
                }
            });
            setNodes(newNodes);
            setEdges(newEdges);

            if (foundTargetId) {
                setEndNode(foundTargetId);
            }
        }
    }, [mall, targetStoreName]);

    // Generate Text Instructions
    const generateInstructions = useCallback((pathNodes) => {
        const steps = [];
        if (pathNodes.length < 2) return steps;

        for (let i = 0; i < pathNodes.length - 1; i++) {
            const curr = nodes.find(n => n.id === pathNodes[i]);
            const next = nodes.find(n => n.id === pathNodes[i + 1]);

            if (!curr || !next) continue;

            const dx = next.x - curr.x;
            const dy = next.y - curr.y;
            const dist = Math.round(Math.sqrt(dx * dx + dy * dy) / 10); // Approx meters

            let direction = "Proceed";
            // Simple cardinal direction logic
            if (Math.abs(dx) > Math.abs(dy)) {
                direction = dx > 0 ? "Walk East" : "Walk West";
            } else {
                direction = dy > 0 ? "Walk South" : "Walk North";
            }

            // Refine text based on node type
            if (i === 0) steps.push(`Start at ${curr.label}`);

            let action = `${direction} ${dist}m towards ${next.label}`;
            if (next.type === 'store') action = `Arrive at destination: ${next.label}`;
            else if (next.type === 'elevator') action = `Take elevator at ${next.label}`;
            else if (next.label.includes('Corridor')) action = `Continue down ${next.label} (${dist}m)`;

            steps.push(action);
        }
        return steps;
    }, [nodes]);

    // Dijkstra's Algorithm
    const findPath = useCallback((startId, endId) => {
        const graph = {};
        nodes.forEach(node => graph[node.id] = []);
        edges.forEach(edge => {
            if (!graph[edge.from]) graph[edge.from] = [];
            if (!graph[edge.to]) graph[edge.to] = []; // Ensure both exist
            // Check if connection already exists to avoid dupes from simple merge
            if (!graph[edge.from].find(n => n.node === edge.to))
                graph[edge.from].push({ node: edge.to, weight: 1 });
            if (!graph[edge.to].find(n => n.node === edge.from))
                graph[edge.to].push({ node: edge.from, weight: 1 });
        });

        const distances = {};
        const previous = {};
        const queue = [];

        nodes.forEach(node => {
            distances[node.id] = Infinity;
            previous[node.id] = null;
            queue.push(node.id);
        });

        distances[startId] = 0;

        while (queue.length > 0) {
            queue.sort((a, b) => distances[a] - distances[b]);
            const current = queue.shift();
            if (current === endId) break;
            if (distances[current] === Infinity) break;

            if (graph[current]) {
                graph[current].forEach(neighbor => {
                    if (distances[neighbor.node] === undefined) return; // Node might not be in initial queue if simplified
                    const alt = distances[current] + neighbor.weight;
                    if (alt < distances[neighbor.node]) {
                        distances[neighbor.node] = alt;
                        previous[neighbor.node] = current;
                    }
                });
            }
        }

        const pathTrace = [];
        let u = endId;
        if (previous[u] || u === startId) {
            while (u) {
                pathTrace.unshift(u);
                u = previous[u];
            }
        }
        return pathTrace;
    }, [nodes, edges]);

    useEffect(() => {
        if (startNode && endNode && nodes.length > 0) {
            const calculatedPath = findPath(startNode, endNode);
            setPath(calculatedPath);
            setInstructions(generateInstructions(calculatedPath));
            setIsSimulating(false);
        }
    }, [startNode, endNode, nodes, findPath, generateInstructions]);

    // Simulation Logic
    useEffect(() => {
        let animationFrame;
        if (isSimulating && path.length > 1) {
            let currentIndex = 0;
            let progress = 0;
            const speed = 0.015; // slightly slower for readability

            const animate = () => {
                if (currentIndex >= path.length - 1) {
                    setIsSimulating(false);
                    return;
                }

                const currentNode = nodes.find(n => n.id === path[currentIndex]);
                const nextNode = nodes.find(n => n.id === path[currentIndex + 1]);

                if (currentNode && nextNode) {
                    const dx = nextNode.x - currentNode.x;
                    const dy = nextNode.y - currentNode.y;
                    const currentX = currentNode.x + dx * progress;
                    const currentY = currentNode.y + dy * progress;

                    setWalkerPos({ x: currentX, y: currentY });

                    progress += speed;
                    if (progress >= 1) {
                        progress = 0;
                        currentIndex++;
                    }
                }
                animationFrame = requestAnimationFrame(animate);
            };

            const start = nodes.find(n => n.id === path[0]);
            if (start) setWalkerPos({ x: start.x, y: start.y });

            animate();
        }
        return () => cancelAnimationFrame(animationFrame);
    }, [isSimulating, path, nodes]);

    return (
        <div className="glass-card fade-in" style={{
            padding: '0',
            maxWidth: '1200px',
            margin: '0 auto',
            height: '85vh',
            display: 'flex',
            flexDirection: 'row', // Force row layout to prevent map from being pushed down
            overflow: 'hidden'
        }}>

            {/* Left Panel: Controls & Instructions */}
            <div style={{ width: '350px', background: 'rgba(0,0,0,0.2)', padding: '20px', display: 'flex', flexDirection: 'column', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ marginBottom: 20 }}>
                    <button className="btn-ghost" onClick={onBack} style={{ marginBottom: 10 }}>← Back</button>
                    <h2 className="section-title" style={{ margin: '0 0 10px 0' }}>Navigation</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{mall ? mall.name : 'Indoor Map'}</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
                    <div>
                        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Start Point</label>
                        <select className="search-input" value={startNode} onChange={(e) => setStartNode(e.target.value)}>
                            {nodes.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
                        </select>
                    </div>

                    <div style={{ textAlign: 'center', fontSize: '1.2rem' }}>⬇️</div>

                    <div>
                        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Destination</label>
                        <select className="search-input" value={endNode || ''} onChange={(e) => setEndNode(e.target.value)}>
                            <option value="" disabled>Select Destination</option>
                            {nodes.filter(n => n.type === 'store').map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
                            <optgroup label="Locations">
                                {nodes.filter(n => n.type !== 'store').map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
                            </optgroup>
                        </select>
                    </div>

                    {path.length > 0 && (
                        <button className="btn-primary" onClick={() => setIsSimulating(true)} disabled={isSimulating}>
                            {isSimulating ? 'Walking...' : 'Start Navigation'}
                        </button>
                    )}
                </div>

                {/* Instructions List */}
                <div style={{ flex: 1, overflowY: 'auto', background: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 15 }}>
                    <h4 style={{ marginTop: 0, color: 'var(--secondary)' }}>Detailed Directions</h4>
                    {instructions.length > 0 ? (
                        <ul style={{ paddingLeft: 20, margin: 0 }}>
                            {instructions.map((step, i) => (
                                <li key={i} style={{ marginBottom: 10, lineHeight: 1.4, color: i === 0 ? 'white' : 'rgba(255,255,255,0.8)' }}>
                                    {step}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Select a destination to see instructions.</p>
                    )}
                </div>
            </div>

            {/* Right Panel: Map */}
            <div className="map-container" style={{ flex: 1, position: 'relative', background: '#0f172a' }}>
                <svg className="map-svg" viewBox="0 0 800 800" style={{ width: '100%', height: '100%', preserveAspectRatio: 'xMidYMid meet' }}>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />

                    {/* Edges */}
                    {edges.map((edge, i) => {
                        const n1 = nodes.find(n => n.id === edge.from);
                        const n2 = nodes.find(n => n.id === edge.to);
                        if (!n1 || !n2) return null;

                        const isPath = path.includes(edge.from) && path.includes(edge.to) &&
                            Math.abs(path.indexOf(edge.from) - path.indexOf(edge.to)) === 1;

                        return (
                            <line
                                key={i} x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y}
                                stroke={isPath ? "var(--secondary)" : "rgba(255,255,255,0.08)"}
                                strokeWidth={isPath ? 4 : 2}
                                strokeLinecap="round"
                                strokeDasharray={!isPath ? "5,5" : ""}
                            />
                        );
                    })}

                    {/* Nodes */}
                    {nodes.map(node => {
                        const isStart = node.id === startNode;
                        const isEnd = node.id === endNode;

                        let fill = "rgba(255,255,255,0.2)";
                        let r = 6;
                        let stroke = "none";

                        if (node.type === 'store') { fill = "var(--primary)"; r = 10; stroke = "rgba(255,255,255,0.5)"; }
                        if (node.type === 'hub') { fill = "rgba(255,255,255,0.1)"; r = 20; }

                        // Highlight Path Nodes
                        if (path.includes(node.id)) {
                            fill = "white";
                            if (node.type === 'store') fill = "var(--primary-light)";
                        }

                        if (isStart) { fill = "#2ecc71"; r = 14; stroke = "white"; }
                        if (isEnd) { fill = "#e74c3c"; r = 14; stroke = "white"; }

                        return (
                            <g key={node.id} onClick={() => setEndNode(node.id)} className="map-node" style={{ cursor: 'pointer' }}>
                                <circle cx={node.x} cy={node.y} r={r} fill={fill} stroke={stroke} strokeWidth="2" />
                                {(node.type === 'store' || isStart || isEnd) && (
                                    <text x={node.x} y={node.y - 18} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" style={{ textShadow: '0 2px 4px black', pointerEvents: 'none' }}>
                                        {node.label}
                                    </text>
                                )}
                            </g>
                        );
                    })}

                    {/* Walker Simulation */}
                    {isSimulating && (
                        <>
                            <circle
                                cx={walkerPos.x}
                                cy={walkerPos.y}
                                r="8"
                                fill="var(--accent)"
                                stroke="white"
                                strokeWidth="2"
                                className="path-walker"
                            />
                            <circle
                                cx={walkerPos.x}
                                cy={walkerPos.y}
                                r="15"
                                fill="none"
                                stroke="var(--accent)"
                                opacity="0.5"
                                className="path-walker-pulse"
                            >
                                <animate attributeName="r" from="8" to="20" dur="1s" repeatCount="indefinite" />
                                <animate attributeName="opacity" from="0.8" to="0" dur="1s" repeatCount="indefinite" />
                            </circle>
                        </>
                    )}
                </svg>

                <div style={{ position: 'absolute', bottom: 20, right: 20, background: 'rgba(0,0,0,0.6)', padding: '5px 10px', borderRadius: 20, fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>
                    Interactive Map • Click nodes to set destination
                </div>
            </div>
        </div>
    );
};

export default IndoorNavigation;
