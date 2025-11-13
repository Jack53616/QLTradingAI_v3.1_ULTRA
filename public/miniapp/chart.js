
// Lightweight chart setup
export function createChart(container, data) {
    if (!window.LightweightCharts) {
        console.error("Chart library missing");
        return;
    }

    const chart = LightweightCharts.createChart(container, {
        width: container.clientWidth,
        height: container.clientHeight,
        layout: { background: { color: '#000' }, textColor: '#fff' },
        grid: { vertLines: { color: '#222' }, horzLines: { color: '#222' } }
    });

    const series = chart.addLineSeries({ color: '#6A5ACD' });

    series.setData(data);

    return { chart, series };
}
