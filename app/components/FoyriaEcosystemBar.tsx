import { useEffect, useState } from "react";

/**
 * Foyria 四系统双向联邦顶条：
 * 提供一键返回站笺 Ops / 生态总览，以及直达 OpenSEO、AI Gateway 的跨系统入口；
 * 按当前访问域名自动适配本机端口与公网域名（SSR 默认指向公网，避免 Workers 首屏闪烁）。
 */
export default function FoyriaEcosystemBar() {
	const [isLocal, setIsLocal] = useState(false);

	useEffect(() => {
		const host = window.location.host;
		setIsLocal(
			host.startsWith("127.0.0.1") ||
				host.startsWith("localhost") ||
				host.startsWith("[::1]"),
		);
	}, []);

	const opsBase = isLocal ? "http://127.0.0.1:3190" : "https://ops.foyria.com";
	const seoUrl = isLocal ? "http://localhost:3001" : "https://seo.foyria.com";
	const gatewayUrl = "http://127.0.0.1:4310";

	return (
		<nav className="foyria-eco-bar" aria-label="Foyria 四系统生态导航">
			<div className="foyria-eco-list">
				<span className="foyria-eco-brand">Foyria 生态</span>
				<a
					className="foyria-eco-link"
					href={`${opsBase}/`}
					target="_blank"
					rel="noopener noreferrer"
				>
					<span className="foyria-eco-dot foyria-eco-dot-ops" aria-hidden="true" />
					<span>← 站笺 Ops</span>
				</a>
				<a
					className="foyria-eco-link"
					href={`${opsBase}/ecosystem`}
					target="_blank"
					rel="noopener noreferrer"
				>
					<span>生态总览</span>
				</a>
				<a
					className="foyria-eco-link"
					href={seoUrl}
					target="_blank"
					rel="noopener noreferrer"
				>
					<span className="foyria-eco-dot foyria-eco-dot-seo" aria-hidden="true" />
					<span>OpenSEO</span>
				</a>
				<a
					className="foyria-eco-link"
					href={gatewayUrl}
					target="_blank"
					rel="noopener noreferrer"
					title="AI Gateway 全站总控台（本机私有 127.0.0.1:4310）"
				>
					<span className="foyria-eco-dot foyria-eco-dot-gw" aria-hidden="true" />
					<span>AI Gateway</span>
				</a>
				<span className="foyria-eco-link is-current" aria-current="page">
					<span className="foyria-eco-dot foyria-eco-dot-inbox" aria-hidden="true" />
					<span>Agentic Inbox</span>
				</span>
			</div>
		</nav>
	);
}
