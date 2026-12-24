import { useEffect, useId, useState } from 'react';

let mermaidInitialized = false;

const useLogic = (chart: string) => {
  const reactId = useId();
  const diagramId = `family-tree-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [svg, setSvg] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    const renderDiagram = async () => {
      try {
        const { default: mermaid } = await import('mermaid');

        if (!mermaidInitialized) {
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: 'strict',
            theme: 'neutral',
            flowchart: { useMaxWidth: false },
          });
          mermaidInitialized = true;
        }

        const result = await mermaid.render(diagramId, chart);

        if (active) {
          setSvg(result.svg);
          setError(false);
        }
      } catch {
        if (active) {
          setError(true);
        }
      }
    };

    void renderDiagram();

    return () => {
      active = false;
    };
  }, [chart, diagramId]);

  return { error, svg };
};

export default useLogic;
