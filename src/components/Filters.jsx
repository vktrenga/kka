import { useState } from "react";

export default function Filters() {
	const [mode, setMode] = useState("week");
	const [store, setStore] = useState("S1");

	return (
		<div
			className="filters"
			style={{
				display: "flex",
				gap: "24px",
				alignItems: "center",
				background: "#fff",
				padding: "18px 28px",
				borderRadius: "10px",
				boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
				marginBottom: "24px",
				flexWrap: "wrap",
			}}
		>
			<label style={{ fontWeight: 600, color: "#374151" }}>Store</label>
			<select
				value={store}
				onChange={e => setStore(e.target.value)}
				style={{
					padding: "8px 16px",
					borderRadius: "6px",
					border: "1px solid #d1d5db",
					fontSize: "15px",
					background: "#f9fafb",
					color: "#374151",
					minWidth: "120px",
				}}
			>
				<option value="S1">S1</option>
				<option value="S2">S2</option>
				<option value="S3">S3</option>
			</select>
			<label style={{ fontWeight: 600, color: "#374151" }}>Mode</label>
			<select
				value={mode}
				onChange={e => setMode(e.target.value)}
				style={{
					padding: "8px 16px",
					borderRadius: "6px",
					border: "1px solid #d1d5db",
					fontSize: "15px",
					background: "#f9fafb",
					color: "#374151",
					minWidth: "120px",
				}}
			>
				<option value="days">Days</option>
				<option value="month">Month</option>
				<option value="week">Week</option>
				<option value="year">Year</option>
			</select>
			{mode === "days" && (
				<>
					<input
						type="date"
						style={{
							padding: "8px 12px",
							borderRadius: "6px",
							border: "1px solid #d1d5db",
							fontSize: "15px",
							background: "#f9fafb",
							color: "#374151",
						}}
					/>
					<input
						type="date"
						style={{
							padding: "8px 12px",
							borderRadius: "6px",
							border: "1px solid #d1d5db",
							fontSize: "15px",
							background: "#f9fafb",
							color: "#374151",
						}}
					/>
				</>
			)}
			{mode === "month" && (
				<>
					<select
						style={{
							padding: "8px 16px",
							borderRadius: "6px",
							border: "1px solid #d1d5db",
							fontSize: "15px",
							background: "#f9fafb",
							color: "#374151",
						}}
					>
						<option>Jan</option>
						<option>Feb</option>
					</select>
					<select
						style={{
							padding: "8px 16px",
							borderRadius: "6px",
							border: "1px solid #d1d5db",
							fontSize: "15px",
							background: "#f9fafb",
							color: "#374151",
						}}
					>
						<option>2025</option>
						<option>2026</option>
					</select>
				</>
			)}
			{mode === "week" && (
				<>
					<select
						style={{
							padding: "8px 16px",
							borderRadius: "6px",
							border: "1px solid #d1d5db",
							fontSize: "15px",
							background: "#f9fafb",
							color: "#374151",
						}}
					>
						<option>Jun</option>
						<option>Jul</option>
					</select>
					<select
						style={{
							padding: "8px 16px",
							borderRadius: "6px",
							border: "1px solid #d1d5db",
							fontSize: "15px",
							background: "#f9fafb",
							color: "#374151",
						}}
					>
						<option>2025</option>
						<option>2026</option>
					</select>
				</>
			)}
			{mode === "year" && (
				<select
					style={{
						padding: "8px 16px",
						borderRadius: "6px",
						border: "1px solid #d1d5db",
						fontSize: "15px",
						background: "#f9fafb",
						color: "#374151",
					}}
				>
					<option>2025</option>
					<option>2026</option>
				</select>
			)}
			<button
				style={{
					marginLeft: "auto",
					padding: "10px 32px",
					background: "#2563eb",
					color: "#fff",
					border: "none",
					borderRadius: "8px",
					fontWeight: 600,
					fontSize: "16px",
					boxShadow: "0 1px 4px rgba(37,99,235,0.08)",
					cursor: "pointer",
					transition: "background 0.2s",
				}}
			>
				Search
			</button>
		</div>
	);
}