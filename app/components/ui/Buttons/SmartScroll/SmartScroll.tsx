// @/app/components/ui/Buttons/SmartScroll/SmartScroll.tsx
"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import "./SmartScroll.css";

export default function SmartScroll() {
	// حالة لتحديد هل المستخدم نزل لأسفل (true) أم ما زال في الأعلى (false)
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		// مراقبة موضع التمرير في الصفحة لتحديث حالة الزر
		const handleScroll = () => {
			if (window.scrollY > 180) {
				setIsScrolled(true);
			} else {
				setIsScrolled(false);
			}
		};

		// تشغيل الدالة عند التحميل لتحديد الموضع الصحيح فوراً
		handleScroll();

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	// دالة سكرول مخصصة فائقة الانسيابية باستخدام requestAnimationFrame (نفس انسيابية الزر القديم)
	const smoothScrollTo = (targetPosition: number, duration = 750) => {
		const startPosition = window.scrollY;
		const distance = targetPosition - startPosition;
		let startTime: number | null = null;

		const animation = (currentTime: number) => {
			if (startTime === null) startTime = currentTime;
			const timeElapsed = currentTime - startTime;
			const progress = Math.min(timeElapsed / duration, 1);

			// معادلة ease-in-out cubic لبداية ونهاية ناعمة جداً
			const ease = progress < 0.5 ? 4 * progress * progress * progress : (progress - 1) * (2 * progress - 2) * (2 * progress - 2) + 1;

			window.scrollTo(0, startPosition + distance * ease);

			if (timeElapsed < duration) {
				requestAnimationFrame(animation);
			}
		};

		requestAnimationFrame(animation);
	};

	// تنفيذ الصعود أو النزول حسب حالة الزر الحالية
	const handleClick = () => {
		if (isScrolled) {
			// العودة إلى أعلى الصفحة بانسيابية
			smoothScrollTo(0, 750);
		} else {
			// النزول إلى القسم التالي بانسيابية
			smoothScrollTo(window.innerHeight, 750);
		}
	};

	return (
		<button type="button" onClick={handleClick} aria-label={isScrolled ? "العودة إلى أعلى الصفحة" : "النزول إلى القسم التالي"} className={`smart-scroll-btn ${isScrolled ? "is-scrolled" : ""}`}>
			{/* النقطة المضيئة المتحركة داخل الكبسولة (تختفي تلقائياً عند الصعود) */}
			<span className="scroll-mouse-dot"></span>
			{/* أيقونة السهم التي تدور 180 درجة بنعومة لتشير للأعلى */}
			<ChevronDown className="smart-scroll-icon" />
		</button>
	);
}
