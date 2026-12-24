
import { useEffect, useRef } from "react";
import * as d3 from "d3";

interface NetworkNode extends d3.SimulationNodeDatum {
  id: string;
  group: number;
  radius: number;
}

interface NetworkLink extends d3.SimulationLinkDatum<NetworkNode> {
  source: string | NetworkNode;
  target: string | NetworkNode;
}

const WIDTH = 760;
const HEIGHT = 460;
const CENTER_X = WIDTH / 2;
const CENTER_Y = HEIGHT * 0.38;

const initialNodes: NetworkNode[] = [
  { id: "AI Agents", group: 1, radius: 9 },
  { id: "Amazon Bedrock", group: 1, radius: 9 },
  { id: "AgentCore", group: 1, radius: 7 },
  { id: "Generative AI", group: 1, radius: 8 },
  { id: "AI Models", group: 1, radius: 7 },
  { id: "Inference", group: 1, radius: 7 },
  { id: "Kiro", group: 2, radius: 8 },
  { id: "Automation", group: 2, radius: 7 },
  { id: "DevOps", group: 2, radius: 7 },
  { id: "Observability", group: 2, radius: 7 },
  { id: "Enterprise AI", group: 2, radius: 8 },
  { id: "Data & Analytics", group: 3, radius: 8 },
  { id: "Databases", group: 3, radius: 7 },
  { id: "Storage", group: 3, radius: 7 },
  { id: "Governance", group: 3, radius: 7 },
  { id: "Security", group: 4, radius: 8 },
  { id: "Compliance", group: 4, radius: 7 },
  { id: "Cloud", group: 4, radius: 9 },
  { id: "Infrastructure", group: 5, radius: 8 },
  { id: "Compute", group: 5, radius: 8 },
  { id: "Trainium", group: 5, radius: 8 },
  { id: "Graviton", group: 5, radius: 7 },
  { id: "Networking", group: 5, radius: 7 },
  { id: "AWS Quick", group: 2, radius: 7 },
];

const initialLinks: NetworkLink[] = [
  { source: "AI Agents", target: "Amazon Bedrock" },
  { source: "AI Agents", target: "AgentCore" },
  { source: "AI Agents", target: "Generative AI" },
  { source: "AI Agents", target: "Enterprise AI" },
  { source: "Amazon Bedrock", target: "AI Models" },
  { source: "Amazon Bedrock", target: "Inference" },
  { source: "Amazon Bedrock", target: "AgentCore" },
  { source: "Generative AI", target: "AI Models" },
  { source: "Kiro", target: "Automation" },
  { source: "Kiro", target: "DevOps" },
  { source: "Kiro", target: "AWS Quick" },
  { source: "Automation", target: "Enterprise AI" },
  { source: "DevOps", target: "Observability" },
  { source: "Enterprise AI", target: "Data & Analytics" },
  { source: "Data & Analytics", target: "Databases" },
  { source: "Data & Analytics", target: "Storage" },
  { source: "Data & Analytics", target: "Governance" },
  { source: "Governance", target: "Security" },
  { source: "Security", target: "Compliance" },
  { source: "Security", target: "Cloud" },
  { source: "Cloud", target: "Infrastructure" },
  { source: "Cloud", target: "Compute" },
  { source: "Infrastructure", target: "Networking" },
  { source: "Compute", target: "Trainium" },
  { source: "Compute", target: "Graviton" },
  { source: "Trainium", target: "Inference" },
  { source: "Graviton", target: "Compute" },
  { source: "Observability", target: "Cloud" },
  { source: "AgentCore", target: "Security" },
  { source: "AWS Quick", target: "Data & Analytics" },
  { source: "Storage", target: "Cloud" },
  { source: "Networking", target: "Security" },
  { source: "Inference", target: "Compute" },
];

const groupColors: Record<number, string> = {
  1: "#60A5FA",
  2: "#38BDF8",
  3: "#818CF8",
  4: "#A5B4FC",
  5: "#22D3EE",
};

export default function AnimatedNetwork() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Clone the data so D3 does not mutate the original arrays.
    const nodes: NetworkNode[] = initialNodes.map((node) => ({
      ...node,
      x: WIDTH / 2 + (Math.random() - 0.5) * 260,
      y: HEIGHT / 2 + (Math.random() - 0.5) * 170,
    }));

    const links: NetworkLink[] = initialLinks.map((link) => ({
      source: link.source as string,
      target: link.target as string,
    }));

    const defs = svg.append("defs");

    const glow = defs
      .append("filter")
      .attr("id", "network-glow")
      .attr("x", "-100%")
      .attr("y", "-100%")
      .attr("width", "300%")
      .attr("height", "300%");

    glow
      .append("feGaussianBlur")
      .attr("stdDeviation", "3.5")
      .attr("result", "coloredBlur");

    const merge = glow.append("feMerge");
    merge.append("feMergeNode").attr("in", "coloredBlur");
    merge.append("feMergeNode").attr("in", "SourceGraphic");

    const root = svg.append("g").attr("class", "network-root");

    const linkSelection = root
      .append("g")
      .attr("class", "network-links")
      .selectAll<SVGLineElement, NetworkLink>("line")
      .data(links)
      .join("line")
      .attr("stroke", "#60A5FA")
      .attr("stroke-opacity", 0.28)
      .attr("stroke-width", 1.15);

    const nodeSelection = root
      .append("g")
      .attr("class", "network-nodes")
      .selectAll<SVGGElement, NetworkNode>("g")
      .data(nodes)
      .join("g")
      .attr("class", "network-node");

    nodeSelection
      .append("circle")
      .attr("r", (d) => d.radius + 5)
      .attr("fill", (d) => groupColors[d.group] ?? "#60A5FA")
      .attr("opacity", 0.12)
      .attr("filter", "url(#network-glow)");

    nodeSelection
      .append("circle")
      .attr("r", (d) => d.radius)
      .attr("fill", (d) => groupColors[d.group] ?? "#60A5FA")
      .attr("stroke", "#DBEAFE")
      .attr("stroke-width", 1.1)
      .attr("stroke-opacity", 0.8);

    nodeSelection
      .append("circle")
      .attr("r", (d) => Math.max(2, d.radius * 0.28))
      .attr("fill", "#FFFFFF")
      .attr("opacity", 0.9)
      .attr("cx", (d) => -d.radius * 0.22)
      .attr("cy", (d) => -d.radius * 0.22);

    nodeSelection
      .append("text")
      .text((d) => d.id)
      .attr("text-anchor", "middle")
      .attr("dy", (d) => d.radius + 17)
      .attr("fill", "#DBEAFE")
      .attr("font-size", 11.5)
      .attr("font-family", "Inter, Arial, sans-serif")
      .attr("font-weight", 500)
      .attr("letter-spacing", "0.1px")
      .attr("paint-order", "stroke")
      .attr("stroke", "#07172F")
      .attr("stroke-width", 3)
      .attr("stroke-linejoin", "round");

    const simulation = d3
  .forceSimulation<NetworkNode>(nodes)
  .force(
    "link",
    d3
      .forceLink<NetworkNode, NetworkLink>(links)
      .id((d) => d.id)
      .distance(82)
      .strength(0.38)
  )
  .force("charge", d3.forceManyBody<NetworkNode>().strength(-165))
  .force("center", d3.forceCenter(CENTER_X, CENTER_Y))
  .force(
    "collision",
    d3.forceCollide<NetworkNode>().radius((d) => d.radius + 17)
  )
  .force("x", d3.forceX<NetworkNode>(CENTER_X).strength(0.07))
  .force("y", d3.forceY<NetworkNode>(CENTER_Y).strength(0.12))
  .alpha(1)
  .alphaDecay(0.025)
  .velocityDecay(0.35);

    simulation.on("tick", () => {
      const leftPadding = 48;
const rightPadding = 48;
const topPadding = 42;
const bottomPadding = 82;

      nodes.forEach((node) => {
        node.x = Math.max(
          leftPadding,
          Math.min(WIDTH - rightPadding, node.x ?? CENTER_X)
        );

        node.y = Math.max(
          topPadding,
          Math.min(HEIGHT - bottomPadding, node.y ?? CENTER_Y)
        );
      });

      linkSelection
        .attr("x1", (d) => (d.source as NetworkNode).x ?? WIDTH / 2)
        .attr("y1", (d) => (d.source as NetworkNode).y ?? HEIGHT / 2)
        .attr("x2", (d) => (d.target as NetworkNode).x ?? WIDTH / 2)
        .attr("y2", (d) => (d.target as NetworkNode).y ?? HEIGHT / 2);

      nodeSelection.attr(
        "transform",
        (d) => `translate(${d.x ?? WIDTH / 2},${d.y ?? HEIGHT / 2})`
      );
    });

    // Gentle continuous movement after the initial force layout settles.
    const motionTimer = d3.timer((elapsed) => {
      const pulse = Math.sin(elapsed / 1600) * 0.012;

      simulation
        .alpha(Math.max(simulation.alpha(), 0.025 + Math.abs(pulse)))
        .restart();
    });

    return () => {
      motionTimer.stop();
      simulation.stop();
      svg.selectAll("*").remove();
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 block h-full w-full overflow-visible"
      aria-hidden="true"
      focusable="false"
    />
  );
}
