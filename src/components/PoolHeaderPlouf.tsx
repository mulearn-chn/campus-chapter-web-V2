// @ts-nocheck
'use client'
/**
 * PoolHeaderPlouf — PoolHeaderPlouf
 * 100% self-contained: one file, React 18 + the imports below. Fonts load from
 * Google Fonts; images/media load from cdn.header.design.
 *
 *
 */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { chapter } from '@/lib/data'
import { useEffect, useRef, useState } from 'react'
import { useMode } from './ModeProvider'

/* three r160 RoomEnvironment, inlined so reflections look the same on newer three */
const RoomEnvironment = (() => {
  const { BackSide, BoxGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, PointLight, Scene } = THREE
class RoomEnvironment extends Scene {

	constructor( renderer = null ) {

		super();

		const geometry = new BoxGeometry();
		geometry.deleteAttribute( 'uv' );

		const roomMaterial = new MeshStandardMaterial( { side: BackSide } );
		const boxMaterial = new MeshStandardMaterial();

		let intensity = 5;

		if ( renderer !== null && renderer._useLegacyLights !== true ) intensity = 900;

		const mainLight = new PointLight( 0xffffff, intensity, 28, 2 );
		mainLight.position.set( 0.418, 16.199, 0.300 );
		this.add( mainLight );

		const room = new Mesh( geometry, roomMaterial );
		room.position.set( - 0.757, 13.219, 0.717 );
		room.scale.set( 31.713, 28.305, 28.591 );
		this.add( room );

		const box1 = new Mesh( geometry, boxMaterial );
		box1.position.set( - 10.906, 2.009, 1.846 );
		box1.rotation.set( 0, - 0.195, 0 );
		box1.scale.set( 2.328, 7.905, 4.651 );
		this.add( box1 );

		const box2 = new Mesh( geometry, boxMaterial );
		box2.position.set( - 5.607, - 0.754, - 0.758 );
		box2.rotation.set( 0, 0.994, 0 );
		box2.scale.set( 1.970, 1.534, 3.955 );
		this.add( box2 );

		const box3 = new Mesh( geometry, boxMaterial );
		box3.position.set( 6.167, 0.857, 7.803 );
		box3.rotation.set( 0, 0.561, 0 );
		box3.scale.set( 3.927, 6.285, 3.687 );
		this.add( box3 );

		const box4 = new Mesh( geometry, boxMaterial );
		box4.position.set( - 2.017, 0.018, 6.124 );
		box4.rotation.set( 0, 0.333, 0 );
		box4.scale.set( 2.002, 4.566, 2.064 );
		this.add( box4 );

		const box5 = new Mesh( geometry, boxMaterial );
		box5.position.set( 2.291, - 0.756, - 2.621 );
		box5.rotation.set( 0, - 0.286, 0 );
		box5.scale.set( 1.546, 1.552, 1.496 );
		this.add( box5 );

		const box6 = new Mesh( geometry, boxMaterial );
		box6.position.set( - 2.193, - 0.369, - 5.547 );
		box6.rotation.set( 0, 0.516, 0 );
		box6.scale.set( 3.875, 3.487, 2.986 );
		this.add( box6 );


		// -x right
		const light1 = new Mesh( geometry, createAreaLightMaterial( 50 ) );
		light1.position.set( - 16.116, 14.37, 8.208 );
		light1.scale.set( 0.1, 2.428, 2.739 );
		this.add( light1 );

		// -x left
		const light2 = new Mesh( geometry, createAreaLightMaterial( 50 ) );
		light2.position.set( - 16.109, 18.021, - 8.207 );
		light2.scale.set( 0.1, 2.425, 2.751 );
		this.add( light2 );

		// +x
		const light3 = new Mesh( geometry, createAreaLightMaterial( 17 ) );
		light3.position.set( 14.904, 12.198, - 1.832 );
		light3.scale.set( 0.15, 4.265, 6.331 );
		this.add( light3 );

		// +z
		const light4 = new Mesh( geometry, createAreaLightMaterial( 43 ) );
		light4.position.set( - 0.462, 8.89, 14.520 );
		light4.scale.set( 4.38, 5.441, 0.088 );
		this.add( light4 );

		// -z
		const light5 = new Mesh( geometry, createAreaLightMaterial( 20 ) );
		light5.position.set( 3.235, 11.486, - 12.541 );
		light5.scale.set( 2.5, 2.0, 0.1 );
		this.add( light5 );

		// +y
		const light6 = new Mesh( geometry, createAreaLightMaterial( 100 ) );
		light6.position.set( 0.0, 20.0, 0.0 );
		light6.scale.set( 1.0, 0.1, 1.0 );
		this.add( light6 );

	}

	dispose() {

		const resources = new Set();

		this.traverse( ( object ) => {

			if ( object.isMesh ) {

				resources.add( object.geometry );
				resources.add( object.material );

			}

		} );

		for ( const resource of resources ) {

			resource.dispose();

		}

	}

}

function createAreaLightMaterial( intensity ) {

	const material = new MeshBasicMaterial();
	material.color.setScalar( intensity );
	return material;

}
  return RoomEnvironment
})()

const FONTS = ["https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=DM+Mono:wght@400;500&family=Instrument+Sans:wght@500;600;700&family=Titan+One&display=swap"]

const CSS = String.raw`
.hd-plouf { position: relative; min-height: 100vh; }
.hd-plouf {
  --pool: #1B5FD0;
  --deep: #0F3C93;
  --navy: #0B2463;
  --cream: #F7F1E3;
  --coral: #FF5E4D;
  --sun: #FFC83D;
  --mint: #5ED6B4;

  --f-word: "Titan One", "Arial Rounded MT Bold", system-ui, sans-serif;
  --f-cond: "Big Shoulders Display", "Arial Narrow", sans-serif;
  --f-ui: "Instrument Sans", system-ui, sans-serif;
  --f-mono: "DM Mono", ui-monospace, monospace;

  --gutter: clamp(16px, 3.9vw, 56px);
  --topbar-h: clamp(76px, 8vw, 110px);
}
.hd-plouf, .hd-plouf *, .hd-plouf::before, .hd-plouf *::before, .hd-plouf::after, .hd-plouf *::after { box-sizing: border-box; }
.hd-plouf { background: var(--pool); }
.hd-plouf { margin: 0; background: var(--pool); color: var(--cream); font-family: var(--f-ui); -webkit-font-smoothing: antialiased; overflow-x: clip; }
.hd-plouf a { color: inherit; text-decoration: none; }
.hd-plouf .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.hd-plouf .curtain { position: absolute; inset: 0; z-index: 200; display: flex; pointer-events: none; }
.hd-plouf .curtain span { flex: 1; height: 100%; will-change: transform; }
.hd-plouf .curtain span:nth-child(1) { background: var(--deep); }
.hd-plouf .curtain span:nth-child(2) { background: var(--coral); }
.hd-plouf .curtain span:nth-child(3) { background: var(--sun); }
.hd-plouf .curtain span:nth-child(4) { background: var(--mint); }
.hd-plouf .curtain span:nth-child(5) { background: var(--cream); }
.hd-plouf .cursor { position: fixed; left: 0; top: 0; z-index: 300; pointer-events: none; display: none; }
.hd-plouf.has-cursor .cursor { display: block; }
.hd-plouf.has-cursor, .hd-plouf.has-cursor a { cursor: none; }
.hd-plouf .cursor-dot { position: absolute; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: var(--cream); box-shadow: 0 0 0 2px var(--navy); transition: transform .35s cubic-bezier(.2,.8,.2,1), opacity .3s; opacity: 0; }
.hd-plouf .cursor.is-on .cursor-dot { opacity: 1; }
.hd-plouf .cursor.is-hover .cursor-dot { transform: scale(4.6); background: var(--sun); box-shadow: none; }
.hd-plouf .cursor.is-down .cursor-dot { transform: scale(.7); }
.hd-plouf .cursor.is-hover.is-down .cursor-dot { transform: scale(3.8); }
.hd-plouf .cursor-lab { position: absolute; transform: translate(-50%, -50%); font: 800 13px/1 var(--f-cond); letter-spacing: .04em; text-transform: uppercase; color: var(--navy); white-space: nowrap; opacity: 0; transition: opacity .2s; }
.hd-plouf .cursor.is-hover .cursor-lab { opacity: 1; }
.hd-plouf .cursor.is-splash .cursor-lab { opacity: .9; color: var(--cream); transform: translate(16px, 14px); font-size: 12px; }
.hd-plouf .topbar { position: fixed; z-index: 120; top: 0; left: 0; right: 0; height: var(--topbar-h); padding: 0 var(--gutter); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; pointer-events: none; }
.hd-plouf .topbar > * { pointer-events: auto; }
.hd-plouf .status { justify-self: start; margin: 0; display: inline-flex; align-items: center; gap: 10px; padding: 10px 16px 10px 13px; border-radius: 999px; background: var(--navy); box-shadow: inset 0 0 0 2px rgba(247,241,227,.9); font: 600 clamp(11px, .4vw + 8px, 14px)/1.1 var(--f-ui); letter-spacing: .01em; }
.hd-plouf .status em { font-style: normal; }
.hd-plouf .status .s-short { display: none; }
.hd-plouf .status b { font-weight: 700; font-variant-numeric: tabular-nums; }
.hd-plouf .status-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--mint); box-shadow: 0 0 0 0 rgba(94,214,180,.7); animation: hd-plouf-pulse 1.8s infinite; }
@keyframes hd-plouf-pulse { 0% { box-shadow: 0 0 0 0 rgba(94,214,180,.7); } 70% { box-shadow: 0 0 0 9px rgba(94,214,180,0); } 100% { box-shadow: 0 0 0 0 rgba(94,214,180,0); } }
.hd-plouf .badge { display: block; width: clamp(98px, 9.2vw, 134px); }
.hd-plouf .badge svg { display: block; width: 100%; height: auto; overflow: visible; filter: drop-shadow(0 2px 8px rgba(11,36,99,.25)); }
.hd-plouf .top-actions { justify-self: end; display: inline-flex; align-items: center; gap: 8px; }
.hd-plouf .mode-exit { display: inline-flex; align-items: center; gap: 6px; padding: 11px 14px; border-radius: 999px; background: rgba(11,36,99,.82); color: var(--cream); box-shadow: inset 0 0 0 2px rgba(247,241,227,.85); font: 700 clamp(11px, .35vw + 9px, 13.5px)/1 var(--f-ui); transition: background .25s, color .25s; cursor: pointer; }
.hd-plouf .mode-exit svg { width: 14px; height: 14px; flex-shrink: 0; }
.hd-plouf .mode-exit:hover { background: var(--cream); color: var(--navy); }
.hd-plouf .pass { display: inline-flex; align-items: center; gap: 8px; padding: 12px 18px; border-radius: 999px; background: var(--sun); color: var(--navy); font: 700 clamp(12px, .4vw + 9px, 15px)/1 var(--f-ui); transition: background .3s, color .3s; }
.hd-plouf .pass svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.hd-plouf .pass:hover { background: var(--cream); }
.hd-plouf .pass:hover svg { transform: translate(2px, -2px) rotate(45deg); }
.hd-plouf .hero { position: relative; height: 100vh; height: 100svh; min-height: 560px; overflow: hidden; background: var(--pool); }
.hd-plouf .hero-bg { position: absolute; inset: -12%; will-change: transform; background:
  radial-gradient(120% 80% at 50% 0%, #3A7DE6 0%, transparent 60%),
  repeating-linear-gradient(0deg, rgba(11,36,99,.18) 0 2px, transparent 2px 64px),
  repeating-linear-gradient(90deg, rgba(11,36,99,.18) 0 2px, transparent 2px 64px), var(--pool); }
.hd-plouf .hero-bg canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: 0; transition: opacity .35s ease; }
.hd-plouf .rope { position: absolute; z-index: 4; left: 0; right: 0; top: calc(var(--topbar-h) - 4px); margin: 0; display: flex; justify-content: center; gap: clamp(18px, 3.4vw, 56px); padding: 0 var(--gutter); font: 900 clamp(13px, .55vw + 9px, 18px)/1 var(--f-cond); letter-spacing: .06em; text-transform: uppercase; }
.hd-plouf .rope::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 8px; margin-top: -4px; z-index: -1; border-radius: 4px;
  background: repeating-linear-gradient(90deg, var(--coral) 0 16px, var(--navy) 16px 18px, var(--cream) 18px 34px, var(--navy) 34px 36px); }
.hd-plouf .rope > span { position: relative; padding: 7px 12px 6px; background: var(--pool); border-radius: 6px; box-shadow: inset 0 0 0 2px var(--cream); }
.hd-plouf .rope .rope-hi { background: var(--sun); color: var(--navy); box-shadow: none; }
.hd-plouf .title { position: absolute; z-index: 3; left: 50%; top: 50%; margin: 0; translate: -50% -50%;  will-change: transform; font-weight: 400; line-height: 1; }
.hd-plouf .word { display: flex; align-items: flex-end; font: 400 22vw/.86 var(--f-word); color: var(--cream); letter-spacing: -.01em; white-space: nowrap; }
.hd-plouf .l { position: relative; display: inline-block; transform: rotate(var(--r)) translateY(var(--dy)); transform-origin: 50% 100%; }
.hd-plouf .li { display: inline-block; transform-origin: 50% 100%; will-change: transform; }
.hd-plouf .drop { position: absolute; left: 50%; top: -.2em; width: .17em; margin-left: -.085em; overflow: visible; will-change: transform; }
.hd-plouf .drop path { fill: var(--sun); }
.hd-plouf .drop .drop-hi { fill: none; stroke: var(--cream); stroke-width: 3.2; stroke-linecap: round; opacity: .9; }
.hd-plouf .view { position: absolute; z-index: 2; inset: 0; }
.hd-plouf .view canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: 0; }
.hd-plouf .view-fallback { display: none; }
.hd-plouf.no-gl .view-fallback { display: none; }
.hd-plouf .stamp { position: absolute; z-index: 3; left: calc(var(--gutter) + 1vw); top: 25%; width: clamp(96px, 9vw, 136px); aspect-ratio: 1; }
.hd-plouf .stamp-ring { position: absolute; inset: 0; width: 100%; height: 100%; animation: hd-plouf-spin 18s linear infinite; overflow: visible; }
.hd-plouf .stamp-ring circle { fill: var(--coral); }
.hd-plouf .stamp-ring text { font: 900 19.5px var(--f-cond); letter-spacing: .09em; fill: var(--cream); }
@keyframes hd-plouf-spin { to { transform: rotate(360deg); } }
.hd-plouf .stamp-c { position: absolute; inset: 27%; margin: 0; border-radius: 50%; background: var(--cream); color: var(--navy); display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: .9; }
.hd-plouf .stamp-c b { font: 400 clamp(24px, 2.4vw, 36px)/.9 var(--f-word); }
.hd-plouf .stamp-c span { font: 900 clamp(9px, .7vw, 12px)/1 var(--f-cond); text-transform: uppercase; letter-spacing: .1em; }
.hd-plouf .foot { position: absolute; z-index: 4; left: var(--gutter); right: var(--gutter); bottom: clamp(24px, 4.6vh, 56px); display: flex; justify-content: flex-end; align-items: flex-end; gap: 24px; pointer-events: none; }
.hd-plouf .tag { text-align: right; }
.hd-plouf .tag p { margin: 0; }
.hd-plouf .tag-k { font: 400 clamp(22px, 1.6vw + 8px, 34px)/1 var(--f-word); color: var(--sun); }
.hd-plouf .tag-t { font: 900 clamp(26px, 2.3vw + 8px, 46px)/.92 var(--f-cond); text-transform: uppercase; letter-spacing: .01em; margin-top: 6px !important; }
.hd-plouf .tag-h { font: 600 clamp(11px, .35vw + 9px, 14px)/1 var(--f-ui); margin-top: 10px !important; opacity: .85; }
.hd-plouf .scroll { position: absolute; z-index: 4; left: 50%; bottom: 14px; margin: 0; transform: translateX(-50%); display: flex; flex-direction: row; align-items: center; gap: 10px;  font: 900 12px/1 var(--f-cond); letter-spacing: .16em; text-transform: uppercase; }
.hd-plouf .scroll i { position: relative; width: 2px; height: 22px; background: rgba(247,241,227,.3); border-radius: 2px; overflow: hidden; }
.hd-plouf .scroll i::after { content: ""; position: absolute; left: -2px; top: -8px; width: 6px; height: 8px; border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; background: var(--sun); animation: hd-plouf-drip 1.8s cubic-bezier(.5,0,.75,0) infinite; }
@keyframes hd-plouf-drip { 0% { transform: translateY(0); } 80%, 100% { transform: translateY(32px); } }
.hd-plouf .band { position: relative; padding: clamp(34px, 5vw, 62px) 0; background: var(--navy); overflow: hidden; display: flex; flex-direction: column; justify-content: center; }
.hd-plouf .ribbon { position: relative; width: 130%; margin-left: -15%; overflow: hidden; white-space: nowrap; }
.hd-plouf .ribbon-track { display: inline-flex; align-items: center; gap: clamp(20px, 2.6vw, 44px); padding-right: clamp(20px, 2.6vw, 44px); will-change: transform; }
.hd-plouf .ribbon-a { background: var(--sun); color: var(--navy); transform: rotate(-4deg); padding: clamp(12px, 1.4vw, 22px) 0; }
.hd-plouf .ribbon-a span { font: 400 clamp(40px, 6.4vw, 108px)/1 var(--f-word); text-transform: uppercase; }
.hd-plouf .ribbon-a i { font-style: normal; color: var(--coral); font: 400 clamp(28px, 4.4vw, 72px)/1 var(--f-word); }
.hd-plouf .ribbon-b { background: var(--cream); color: var(--coral); transform: rotate(2.5deg); margin-top: -10px; padding: clamp(9px, 1vw, 16px) 0; }
.hd-plouf .ribbon-b span { font: 900 clamp(26px, 3.6vw, 58px)/1 var(--f-cond); text-transform: uppercase; }
.hd-plouf .ribbon-b i { font-style: normal; color: var(--pool); font-size: clamp(14px, 1.8vw, 28px); }
.hd-plouf .after { background: var(--bg, var(--cream)); color: var(--ink, var(--navy)); padding: clamp(34px, 5vw, 60px) var(--gutter); border-top: 2px solid var(--ink, var(--navy)); }
.hd-plouf .stats-wrap { max-width: 1400px; margin: 0 auto; }
.hd-plouf .stats-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 20px; margin-bottom: clamp(18px, 2.4vw, 28px); }
.hd-plouf .stats-sub { font: 900 clamp(18px, 2.1vw, 28px)/1.05 var(--f-cond); text-transform: uppercase; letter-spacing: .02em; margin: 0; color: var(--ink, var(--navy)); }
.hd-plouf .stats-live { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; border: 2px solid var(--navy); background: var(--mint); color: var(--navy); font: 700 10.5px/1 var(--f-mono); letter-spacing: .14em; text-transform: uppercase; box-shadow: 2px 2px 0 var(--navy); }
.hd-plouf .stats-live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--navy); animation: hd-plouf-pulse 1.8s infinite; }
.hd-plouf .stats-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); }
.hd-plouf .stat-card { border-radius: 20px; border: 2px solid var(--ink, var(--navy)); padding: clamp(16px, 2vw, 24px); box-shadow: 4px 4px 0 var(--ink, var(--navy)); display: flex; flex-direction: column; justify-content: space-between; min-width: 0; }
.hd-plouf .stat-card--sun { background: var(--sun); color: var(--navy); border-color: var(--navy); box-shadow: 4px 4px 0 var(--navy); }
.hd-plouf .stat-card--pool { background: var(--pool); color: var(--cream); border-color: var(--navy); box-shadow: 4px 4px 0 var(--navy); }
.hd-plouf .stat-card--coral { background: var(--coral); color: #ffffff; border-color: var(--navy); box-shadow: 4px 4px 0 var(--navy); }
.hd-plouf .stat-card--elev { background: var(--bg-elev, #FFFDF7); color: var(--ink, var(--navy)); }
.hd-plouf .stat-k { font: 700 clamp(9.5px, .8vw, 11px)/1.2 var(--f-mono); text-transform: uppercase; letter-spacing: .14em; opacity: .82; margin: 0; }
.hd-plouf .stat-v { font: 400 clamp(28px, 3.2vw, 44px)/.98 var(--f-word); font-variant-numeric: tabular-nums; margin: 10px 0 4px; word-break: break-word; }
.hd-plouf .stat-d { font: 600 clamp(11px, .9vw, 12.5px)/1.35 var(--f-ui); opacity: .82; margin: 0; }
@media (max-width: 900px) {
.hd-plouf .stamp { top: auto; bottom: 26%; left: auto; right: var(--gutter); }
.hd-plouf .scroll { display: none; }
.hd-plouf .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
.hd-plouf { --topbar-h: 64px; --gutter: 12px; }
.hd-plouf .hero { min-height: 540px; }
.hd-plouf .topbar { grid-template-columns: 1fr auto 1fr; gap: 6px; padding: 0 12px; }
.hd-plouf .status { padding: 7px 10px; font-size: 10px; gap: 6px; white-space: nowrap; }
.hd-plouf .status-dot { width: 7px; height: 7px; }
.hd-plouf .status .s-long { display: none; }
.hd-plouf .status .s-short { display: inline; }
.hd-plouf .badge { width: clamp(64px, 19vw, 86px); }
.hd-plouf .top-actions { gap: 6px; }
.hd-plouf .mode-exit { padding: 7px; }
.hd-plouf .mode-exit span { display: none; }
.hd-plouf .pass { padding: 8px 11px; font-size: 11px; gap: 5px; white-space: nowrap; }
.hd-plouf .pass .pass-brand { display: none; }
.hd-plouf .rope { gap: 8px; font-size: 10.5px; top: calc(var(--topbar-h) + 4px); }
.hd-plouf .rope > span { padding: 6px 9px 5px; white-space: nowrap; }
.hd-plouf .rope > span:last-child { display: none; }
.hd-plouf .stamp { width: 66px; top: auto; bottom: 146px; left: 12px; right: auto; }
.hd-plouf .foot { justify-content: center; bottom: 24px; }
.hd-plouf .tag { text-align: center; }
.hd-plouf .band { padding: 28px 0; }
.hd-plouf .stat-card { border-radius: 16px; padding: 14px; box-shadow: 3px 3px 0 var(--navy); }
}
@media (max-width: 390px) {
.hd-plouf .status { font-size: 9.5px; padding: 7px 8px; }
.hd-plouf .status b { display: none; }
.hd-plouf .rope > span:first-child { display: none; }
}
@media (prefers-reduced-motion: reduce) {
.hd-plouf .stamp-ring, .hd-plouf .status-dot, .hd-plouf .scroll i::after { animation: none; }
}
`

/* static markup — the effect below brings it to life */
type PoolStats = {
  students: string
  interestGroups: string
  karma: string
  rank: string
}

function buildMarkup(stats: PoolStats = chapter.stats) {
  return String.raw`
<div class="cursor" id="cursor" aria-hidden="true"><span class="cursor-dot"></span><span class="cursor-lab" id="cursorLab"></span></div>
<header class="topbar" id="topbar">
  <p class="status"><i class="status-dot"></i><span><em class="s-long">CHN Rank #${stats.rank} · ${stats.students}+ learners · </em><em class="s-short">Rank #${stats.rank} · </em><b>${stats.karma}+ Karma</b><span id="statusTemp" style="display:none">24.6</span></span></p>
  <a href="#top" class="badge" id="badge" aria-label="µLearn CHN, replay the intro" data-cursor="again!">
    <svg viewBox="0 0 153 48" fill="none" aria-hidden="true">
      <path d="M24.1383 20.3296C25.1491 20.3296 25.9685 21.149 25.9685 22.1598V22.8523C25.9685 24.2455 24.839 25.3749 23.4458 25.3749H23.1985C20.6923 25.3749 18.9281 24.4186 17.9059 22.506C16.2571 24.8473 13.7674 26.018 10.4368 26.018C8.14779 26.018 5.34208 27.6679 5.34208 29.9569V32.5966C5.34208 34.0718 4.14622 35.2677 2.67104 35.2677C1.19587 35.2677 0 34.0718 0 32.5966V3.31407C0 1.83889 1.19587 0.643029 2.67104 0.643029C4.14622 0.643029 5.34208 1.83889 5.34208 3.31407V15.2843C5.34208 17.098 5.83672 18.5159 6.82599 19.5382C7.81527 20.5275 9.15079 21.0221 10.8326 21.0221C12.7452 21.0221 14.2785 20.445 15.4327 19.2909C16.5868 18.1037 17.1639 16.2901 17.1639 13.8499V3.31407C17.1639 1.8389 18.3598 0.643029 19.835 0.643029C21.3101 0.643029 22.506 1.83889 22.506 3.31407V18.6973C22.506 19.1919 22.6544 19.5877 22.9512 19.8844C23.248 20.1812 23.6437 20.3296 24.1383 20.3296Z" fill="#F7F1E3"/>
      <path d="M36.3698 14.8516C36.3698 17.6585 38.6452 19.9339 41.4521 19.9339H47.7464C49.2489 19.9339 50.4669 21.1519 50.4669 22.6544C50.4669 24.1569 49.2489 25.3749 47.7464 25.3749H40.5742C35.1106 25.3749 30.6814 20.9458 30.6814 15.4822V3.48713C30.6814 1.91634 31.9548 0.642962 33.5256 0.642962C35.0964 0.642962 36.3698 1.91634 36.3698 3.48713V14.8516Z" fill="#F7F1E3"/>
      <path d="M59.8129 15.2843C58.7621 15.2843 57.9617 16.2684 58.4303 17.2089C58.9174 18.1868 59.6055 18.9962 60.4945 19.6371C61.9125 20.6264 63.6437 21.121 65.6882 21.121C67.5877 21.121 69.1691 20.6624 70.4325 19.7452C71.5123 18.9612 72.9583 18.5738 74.1105 19.247C75.3877 19.9933 75.7849 21.6941 74.7145 22.7151C72.4064 24.917 69.3812 26.018 65.6388 26.018C61.6157 26.018 58.3676 24.7978 55.8944 22.3576C53.4212 19.8844 52.1846 16.7682 52.1846 13.009C52.1846 9.31568 53.4047 6.23244 55.8449 3.75925C58.2851 1.25308 61.4179 0 65.243 0C68.8704 0 71.8382 1.26957 74.1465 3.80871C76.4878 6.34785 77.6584 9.43109 77.6584 13.0584C77.6584 14.3417 76.5074 15.2843 75.2242 15.2843H59.8129ZM57.7246 10.9315H72.2669C71.9042 8.91997 71.0633 7.40308 69.7442 6.38083C68.4582 5.35858 66.9413 4.84745 65.1936 4.84745C63.215 4.84745 61.5662 5.39155 60.2472 6.47975C58.9282 7.56796 58.0873 9.05187 57.7246 10.9315Z" fill="#F7F1E3"/>
      <path d="M101.802 3.31408C101.802 1.8389 102.998 0.643029 104.473 0.643029C105.948 0.643029 107.144 1.8389 107.144 3.31407V22.7039C107.144 24.179 105.948 25.3749 104.473 25.3749C102.998 25.3749 101.802 24.1791 101.802 22.7039V21.8135C99.7902 24.6165 96.9049 26.018 93.1456 26.018C89.7491 26.018 86.8472 24.7649 84.44 22.2587C82.0328 19.7196 80.8291 16.6363 80.8291 13.009C80.8291 9.34865 82.0328 6.63895 84.44 3.75925C86.8472 1.25308 89.7491 0 93.1456 0C96.9049 0 99.7902 1.38499 101.802 4.15496V3.31408ZM88.3971 18.6973C89.881 20.1812 91.7441 20.9232 93.9865 20.9232C96.2288 20.9232 98.092 20.1812 99.5759 18.6973C101.06 17.1804 101.802 15.2843 101.802 13.009C101.802 10.7336 101.06 8.85402 99.5759 7.3701C98.092 5.85321 96.2288 5.09477 93.9865 5.09477C91.7441 5.09477 89.881 5.85321 88.3971 7.3701C86.9132 8.85402 86.1712 10.7336 86.1712 13.009C86.1712 15.2843 86.9132 17.1804 88.3971 18.6973Z" fill="#F7F1E3"/>
      <path d="M118.713 4.79799C119.698 2.56375 121.313 1.14337 123.558 0.536855C125.051 0.133504 126.33 1.45163 126.33 2.99824C126.33 4.61579 124.926 5.83049 123.373 6.28221C122.516 6.53136 121.721 6.92697 120.988 7.46903C119.471 8.55723 118.713 10.3709 118.713 12.91V22.7039C118.713 24.1791 117.517 25.3749 116.042 25.3749C114.566 25.3749 113.37 24.1791 113.37 22.7039V3.31407C113.37 1.8389 114.566 0.643029 116.042 0.643029C117.517 0.643029 118.713 1.8389 118.713 3.31407V4.79799Z" fill="#F7F1E3"/>
      <path d="M143.286 0C146.122 0 148.414 0.906835 150.161 2.72051C151.909 4.53418 152.783 7.02386 152.783 10.1895V22.7039C152.783 24.1791 151.587 25.3749 150.112 25.3749C148.637 25.3749 147.441 24.1791 147.441 22.7039V10.7336C147.441 8.88699 146.946 7.46903 145.957 6.47975C144.968 5.49048 143.616 4.99584 141.901 4.99584C140.021 4.99584 138.505 5.58941 137.35 6.77654C136.196 7.93069 135.619 10.0849 135.619 12.1186V22.7039C135.619 24.1791 134.423 25.3749 132.948 25.3749C131.473 25.3749 130.277 24.1791 130.277 22.7039V3.31407C130.277 1.8389 131.473 0.643029 132.948 0.643029C134.423 0.643029 135.619 1.83889 135.619 3.31407V3.80871C137.235 1.26957 139.791 0 143.286 0Z" fill="#F7F1E3"/>
      <text x="151" y="44" text-anchor="end" fill="#F7F1E3" font-family="var(--f-ui), sans-serif" font-size="13" font-weight="700" letter-spacing="0.16em">CHN</text>
    </svg>
  </a>
  <div class="top-actions">
    <button type="button" class="mode-exit" id="modeExit" aria-label="Switch back to minimal view" data-cursor="minimal">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/></svg>
      <span>Minimal</span>
    </button>
    <a href="${chapter.joinUrl}" target="_blank" rel="noopener noreferrer" class="pass" data-cursor="join">Join <span class="pass-brand" style="text-transform:none">µLearn</span> <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg></a>
  </div>
</header>
<div id="ploufRoot">
  <section class="hero" id="top" aria-label="µLearn CHN at College of Engineering Chengannur">
    <div class="curtain" id="curtain" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
    <div class="hero-bg" id="heroBg" aria-hidden="true"><canvas id="pool"></canvas></div>
    <p class="rope" id="rope"><span>College of Engg Chengannur</span><span class="rope-hi"><b style="text-transform:none;font-weight:inherit">µ</b>Learn CHN</span><span>Peer Learning Chapter</span></p>
    <h1 class="title" id="title">
      <span class="sr-only">µLearn CHN — College of Engineering Chengannur campus chapter</span>
      <span class="word" id="word" aria-hidden="true">
        <span class="l" style="--r:-5deg;--dy:.04em"><span class="li"><svg viewBox="0 0 26 36" style="display:block;height:.82em;width:auto;fill:currentColor;transform:translateY(.08em)" aria-hidden="true"><path d="M24.1383 20.3296C25.1491 20.3296 25.9685 21.149 25.9685 22.1598V22.8523C25.9685 24.2455 24.839 25.3749 23.4458 25.3749H23.1985C20.6923 25.3749 18.9281 24.4186 17.9059 22.506C16.2571 24.8473 13.7674 26.018 10.4368 26.018C8.14779 26.018 5.34208 27.6679 5.34208 29.9569V32.5966C5.34208 34.0718 4.14622 35.2677 2.67104 35.2677C1.19587 35.2677 0 34.0718 0 32.5966V3.31407C0 1.83889 1.19587 0.643029 2.67104 0.643029C4.14622 0.643029 5.34208 1.83889 5.34208 3.31407V15.2843C5.34208 17.098 5.83672 18.5159 6.82599 19.5382C7.81527 20.5275 9.15079 21.0221 10.8326 21.0221C12.7452 21.0221 14.2785 20.445 15.4327 19.2909C16.5868 18.1037 17.1639 16.2901 17.1639 13.8499V3.31407C17.1639 1.8389 18.3598 0.643029 19.835 0.643029C21.3101 0.643029 22.506 1.83889 22.506 3.31407V18.6973C22.506 19.1919 22.6544 19.5877 22.9512 19.8844C23.248 20.1812 23.6437 20.3296 24.1383 20.3296Z"/></svg></span></span>
        <span class="l" style="--r:3deg;--dy:-.03em"><span class="li">L</span></span>
        <span class="l" style="--r:-2deg;--dy:.02em"><span class="li">E</span></span>
        <span class="l l-o" style="--r:3deg;--dy:-.02em"><span class="li">A</span>
          <svg class="drop" id="drop" viewBox="0 0 40 56"><path d="M20 2C20 2 4 24 4 35a16 16 0 0 0 32 0C36 24 20 2 20 2Z"/><path class="drop-hi" d="M12 36c0 5 3 8 7 9"/></svg>
        </span>
        <span class="l" style="--r:-3deg;--dy:.03em"><span class="li">R</span></span>
        <span class="l" style="--r:2deg;--dy:-.02em"><span class="li">N</span></span>
      </span>
    </h1>
    <div class="view" id="view" aria-hidden="true" data-cursor="splash!">
      <canvas id="gl"></canvas>
      <div class="view-fallback"><span></span></div>
    </div>
    <div class="stamp" id="stamp" aria-hidden="true">
      <svg class="stamp-ring" viewBox="0 0 200 200">
        <defs><path id="stampPath" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0"/></defs>
        <circle cx="100" cy="100" r="96"/>
        <text><textPath href="#stampPath">PEER LEARNING ✱ PROOF OF WORK ✱ BUILD TOGETHER ✱ </textPath></text>
      </svg>
      <p class="stamp-c"><b>${stats.interestGroups}</b><span>tracks</span></p>
    </div>
    <div class="foot" id="foot">
      <div class="tag">
        <p class="tag-k">Chengannur!</p>
        <p class="tag-t">Learn in public.<br>Build together.</p>
        <p class="tag-h">${stats.students}+ Learners · ${stats.karma}+ Karma</p>
      </div>
    </div>
    <p class="scroll" id="scrollHint"><span>Dive in</span><i></i></p>
  </section>
  <section class="band" aria-label="Chapter pillars and tracks">
    <div class="ribbon ribbon-a"><div class="ribbon-track" data-speed="-1">
      <span>Peer Learning</span><i>✱</i><span>Build Sprints</span><i>✱</i><span>Hackathons</span><i>✱</i><span>Ship Work</span><i>✱</i>
      <span>Peer Learning</span><i>✱</i><span>Build Sprints</span><i>✱</i><span>Hackathons</span><i>✱</i><span>Ship Work</span><i>✱</i>
    </div></div>
    <div class="ribbon ribbon-b"><div class="ribbon-track" data-speed="1">
      <span>Artificial Intelligence</span><i>●</i><span>UI / UX</span><i>●</i><span>Cybersecurity</span><i>●</i><span>Web Dev</span><i>●</i><span>Startups</span><i>●</i>
      <span>Artificial Intelligence</span><i>●</i><span>UI / UX</span><i>●</i><span>Cybersecurity</span><i>●</i><span>Web Dev</span><i>●</i><span>Startups</span><i>●</i>
    </div></div>
  </section>
  <section class="after" id="stats" aria-label="µLearn CHN live chapter statistics">
    <div class="stats-wrap">
      <div class="stats-head">
        <p class="stats-sub">College of Engineering Chengannur · Powered by GTech <span style="text-transform:none">µ</span>Learn</p>
        <span class="stats-live"><i class="stats-live-dot"></i>Live Chapter Stats</span>
      </div>
      <div class="stats-grid">
        <div class="stat-card stat-card--sun">
          <p class="stat-k">Learners Enrolled</p>
          <p class="stat-v">${stats.students}+</p>
          <p class="stat-d">CEC builders on the µLearn grid</p>
        </div>
        <div class="stat-card stat-card--pool">
          <p class="stat-k">Total Karma Earned</p>
          <p class="stat-v">${stats.karma}+</p>
          <p class="stat-d">Proof-of-work points logged live</p>
        </div>
        <div class="stat-card stat-card--coral">
          <p class="stat-k">State Campus Rank</p>
          <p class="stat-v">#${stats.rank}</p>
          <p class="stat-d">Monthly µLearn campus leaderboard</p>
        </div>
        <div class="stat-card stat-card--elev">
          <p class="stat-k">Interest Groups</p>
          <p class="stat-v">${stats.interestGroups}</p>
          <p class="stat-d">AI · UI/UX · Cyber · Web · Startups</p>
        </div>
      </div>
    </div>
  </section>
</div>
`
}

export default function PoolHeaderPlouf({
  liveStats = chapter.stats,
}: {
  liveStats?: PoolStats
}) {
  // bumping the key remounts the hero, which replays its intro
  const [run, setRun] = useState(0)
  const { setMode } = useMode()
  const onExitPlayRef = useRef(() => {})
  onExitPlayRef.current = () => setMode('minimal')
  return <Scene key={run} liveStats={liveStats} onReplay={() => setRun((n) => n + 1)} onExitPlay={() => onExitPlayRef.current()} />
}

function Scene({
  liveStats,
  onReplay,
  onExitPlay,
}: {
  liveStats: PoolStats
  onReplay: () => void
  onExitPlay: () => void
}) {
  const ref = useRef(null)
  const markup = buildMarkup(liveStats)
  useEffect(() => {
    FONTS.forEach((href) => {
      if (document.querySelector(`link[href="${href}"]`)) return
      const l = document.createElement('link')
      l.rel = 'stylesheet'; l.href = href
      document.head.appendChild(l)
    })
    return runHero(ref.current, onReplay, onExitPlay)
  }, [])
  return (
    <>
      <style>{CSS}</style>
      <div ref={ref} className="hd-plouf is-pre" dangerouslySetInnerHTML={{ __html: markup }} />
    </>
  )
}

/* =====================================================================
   The hero's original scripts, run against this component only. `document`
   and `window` below are thin wrappers: queries stay inside the hero, the
   old <html>/<body> is this component's root, and every listener, timer and
   animation frame is released when the component unmounts.
   ===================================================================== */
function runHero(rootEl, onReplay, onExitPlay) {
  let alive = true
  const cleanups = [], timers = new Set()
  const G = globalThis, D = G.document
  const __replay = () => { G.scrollTo(0, 0); onReplay() }
  const addEventListener = (t, f, o) => { G.addEventListener(t, f, o); cleanups.push(() => G.removeEventListener(t, f, o)) }
  const removeEventListener = (t, f, o) => G.removeEventListener(t, f, o)
  const requestAnimationFrame = (f) => (alive ? G.requestAnimationFrame(f) : 0)
  const cancelAnimationFrame = (id) => G.cancelAnimationFrame(id)
  const setTimeout = (f, ms, ...a) => { const id = G.setTimeout(() => { timers.delete(id); if (alive) f(...a) }, ms); timers.add(id); return id }
  const setInterval = (f, ms, ...a) => { const id = G.setInterval(() => { if (alive) f(...a) }, ms); timers.add(id); return id }
  const clearTimeout = (id) => { timers.delete(id); G.clearTimeout(id) }
  const clearInterval = (id) => { timers.delete(id); G.clearInterval(id) }
  const isRootSel = (s) => /^\s*(html|body|:root)\s*$/.test(s)
  const document = new Proxy(D, {
    get(t, k) {
      switch (k) {
        case 'documentElement': case 'body': return rootEl
        case 'querySelector': return (s) => (isRootSel(s) ? rootEl : rootEl.querySelector(s))
        case 'querySelectorAll': return (s) => rootEl.querySelectorAll(s)
        case 'getElementById': return (id) => rootEl.querySelector('#' + CSS_ESCAPE(id))
        case 'getElementsByClassName': return (c) => rootEl.getElementsByClassName(c)
        case 'getElementsByTagName': return (n) => rootEl.getElementsByTagName(n)
        case 'addEventListener': return (ty, f, o) => { t.addEventListener(ty, f, o); cleanups.push(() => t.removeEventListener(ty, f, o)) }
        case 'createElement': return (tag, o) => { const el = t.createElement(tag, o); if (String(tag).toLowerCase() === 'img') el.crossOrigin = 'anonymous'; return el }
      }
      const v = Reflect.get(t, k)
      return typeof v === 'function' ? v.bind(t) : v
    },
  })
  const LIBS = { gsap, ScrollTrigger }
  const window = new Proxy(G, {
    get(t, k) {
      if (k in LIBS) return LIBS[k]
      switch (k) {
        case 'document': return document
        case 'addEventListener': return addEventListener
        case 'removeEventListener': return removeEventListener
        case 'requestAnimationFrame': return requestAnimationFrame
        case 'setTimeout': return setTimeout
        case 'setInterval': return setInterval
        case 'clearTimeout': return clearTimeout
        case 'clearInterval': return clearInterval
      }
      const v = Reflect.get(t, k)
      return typeof v === 'function' && /^[a-z]/.test(String(k)) ? v.bind(t) : v
    },
    set(t, k, v) { return Reflect.set(t, k, v) },
  })
  const self = window
  // CDN images are CORS-enabled: ask for it so canvases/WebGL can read them
  const Image = function (w, h) { const i = new G.Image(w, h); i.crossOrigin = 'anonymous'; return i }
  const CSS_ESCAPE = (s) => (G.CSS && G.CSS.escape ? G.CSS.escape(s) : s);
  gsap.registerPlugin(ScrollTrigger);

  /* classic (non-module) scripts share this scope, like globals on a page */

  ;
  const modules = [
      async () => {
        const __m_gl = (() => {
        /* PLOUF — 3D stage (three r160, everything built in code, no models).
         *
         * Centre piece: a striped swim ring with a rubber duck sitting in the hole and a waving PLOUF pennant.
         * Around it: pool toys on slow orbits (beach ball, lemon slice, ice lollies, starfish, sunglasses,
         * flip-flop, mini ring, duckling, watermelon wedge, ice cubes).
         *
         * Motion is the bar-topas.ch hero, ported 1:1:
         *   enter  = easeOutBack(state.enter, 1.4)  → ring scales from 0 and unwinds (1 - enter) * 4 rad of spin
         *   orbit radius grows with k = clamp(enter * 1.2 - .1); toys scale in with k
         *   toys push each other apart (sphere collisions, 2 passes), bounce off the ring + flag,
         *   and the mouse (ray onto plane z = 0) shoves them; offsets spring home with exp(-dt * .9)
         *   exit   = state.p (scroll through the hero): ring rises + grows, orbits widen, shadow fades
         * Added: state.splash — a click kicks every toy away from the click point and makes the ring "boing".
         *
         * Exposes createStage(canvas, state) → { resize(), render(dt, t) } or throws if WebGL fails.
         */




        const C = {
          coral: '#FF5E4D', cream: '#F7F1E3', sun: '#FFC83D', mint: '#5ED6B4', pool: '#1B5FD0', navy: '#0B2463',
          duck: '#FFD21F', beak: '#FF8A1E', lemon: '#FFE45C', rind: '#3FA34D', melon: '#FF4D5E', wood: '#D9A86C', pink: '#FF8FB1',
        };

        const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
        const easeOutBack = (t, s = 1.7) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2;
        function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

        /* ---------- materials ---------- */
        const vinyl = (o = {}) => new THREE.MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12, ...o });
        const rubber = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3 });
        const matte = (color, r = 0.6) => new THREE.MeshStandardMaterial({ color, roughness: r });

        function canvasTex(w, h, draw) {
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          draw(c.getContext('2d'), w, h);
          const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
          return t;
        }
        /* n alternating stripes along u (= around the ring for a torus) */
        const stripes = (n, a, b) => canvasTex(512, 8, (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect((i * w) / n, 0, w / n + 1, h); } });

        /* ---------- pieces ---------- */
        function swimRing(R, r, n, a, b) {
          const m = new THREE.Mesh(new THREE.TorusGeometry(R, r, 40, 120), vinyl({ map: stripes(n, a, b) }));
          m.rotation.x = Math.PI / 2; // lie flat in XZ
          return m;
        }

        function duck(scale = 1) {
          const g = new THREE.Group();
          const yellow = rubber(C.duck);
          const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 40, 28), yellow);
          body.scale.set(1.25, 0.82, 1);
          const tail = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), yellow);
          tail.scale.set(1, 0.8, 0.8); tail.position.set(-0.68, 0.26, 0); tail.rotation.z = 0.7;
          const head = new THREE.Mesh(new THREE.SphereGeometry(0.4, 36, 26), yellow);
          head.position.set(0.42, 0.72, 0);
          const beak = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 14), rubber(C.beak));
          beak.scale.set(1.15, 0.42, 0.85); beak.position.set(0.8, 0.64, 0);
          const wingGeo = new THREE.SphereGeometry(0.32, 24, 16);
          const wings = [1, -1].map((s) => { const w = new THREE.Mesh(wingGeo, yellow); w.scale.set(1.2, 0.6, 0.35); w.position.set(-0.06, 0.12, s * 0.58); w.rotation.z = 0.35; return w; });
          const eyeM = new THREE.MeshPhysicalMaterial({ color: '#111522', roughness: 0.15, clearcoat: 1 });
          const eyes = [1, -1].map((s) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 12), eyeM); e.position.set(0.7, 0.84, s * 0.2); return e; });
          g.add(body, tail, head, beak, ...wings, ...eyes);
          g.scale.setScalar(scale);
          return g;
        }

        /* Flag on a stick. wave(t) bends the cloth like the reference's flag pick. */
        async function flag() {
          const g = new THREE.Group();
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.1, 12), matte(C.wood, 0.5));
          pole.position.y = 1.05;
          const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), vinyl({ color: C.sun }));
          knob.position.y = 2.12;
          try { await document.fonts.load('80px "Titan One"'); } catch (e) { /* fallback font is fine */ }
          const tex = canvasTex(512, 300, (c, w, h) => {
            c.fillStyle = C.coral;
            c.beginPath(); c.moveTo(0, 0); c.lineTo(w, h * 0.5); c.lineTo(0, h); c.closePath(); c.fill();
            c.fillStyle = C.cream; c.font = '88px "Titan One", sans-serif'; c.textBaseline = 'middle';
            c.fillText('PLOUF', 26, h * 0.52);
          });
          const W = 1.15, H = 0.68;
          const geo = new THREE.PlaneGeometry(W, H, 24, 6);
          geo.translate(W / 2, 0, 0);
          const cloth = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, alphaTest: 0.5, transparent: false, roughness: 0.75 }));
          // pennant: keep only the triangle visible, using the texture alpha
          tex.premultiplyAlpha = false;
          cloth.position.set(0.03, 1.72, 0);
          g.add(pole, knob, cloth);
          const base = geo.attributes.position.array.slice();
          const pos = geo.attributes.position;
          const wave = (t, amp = 1) => {
            for (let i = 0; i < pos.count; i++) {
              const x = base[i * 3], y = base[i * 3 + 1];
              const k = x / W;
              pos.array[i * 3 + 2] = Math.sin(x * 5.2 - t * 5.5 + y * 1.2) * 0.1 * k * amp;
              pos.array[i * 3 + 1] = y - k * k * 0.06 * amp;
            }
            pos.needsUpdate = true;
            geo.computeVertexNormals();
          };
          return { group: g, wave };
        }

        function beachBall(r = 0.42) {
          // equirect texture: 6 gores around, white caps at the poles
          const tex = canvasTex(512, 256, (g, w, h) => {
            const cols = [C.coral, C.cream, C.sun, C.cream, C.mint, C.cream];
            cols.forEach((c, i) => { g.fillStyle = c; g.fillRect((i * w) / 6, 0, w / 6 + 1, h); });
            g.fillStyle = C.cream; g.fillRect(0, 0, w, h * 0.09); g.fillRect(0, h * 0.91, w, h * 0.09);
          });
          return new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), vinyl({ map: tex }));
        }

        function lemonSlice(r = 0.38) {
          const face = canvasTex(256, 256, (g, w) => {
            g.fillStyle = '#F3D23A'; g.beginPath(); g.arc(w / 2, w / 2, w / 2, 0, 7); g.fill();
            g.fillStyle = '#FFF6C9'; g.beginPath(); g.arc(w / 2, w / 2, w * 0.44, 0, 7); g.fill();
            g.fillStyle = C.lemon;
            for (let i = 0; i < 9; i++) {
              const a = (i / 9) * Math.PI * 2, b = ((i + 1) / 9) * Math.PI * 2;
              g.beginPath(); g.moveTo(w / 2 + Math.cos(a + 0.06) * 12, w / 2 + Math.sin(a + 0.06) * 12);
              g.arc(w / 2, w / 2, w * 0.4, a + 0.08, b - 0.08); g.closePath(); g.fill();
            }
          });
          const side = matte('#F3C928', 0.5);
          const top = new THREE.MeshPhysicalMaterial({ map: face, roughness: 0.35, clearcoat: 0.8 });
          return new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.1, 48), [side, top, top]);
        }

        function iceLolly(a, b) {
          const g = new THREE.Group();
          // two-tone pop: the side faces of RoundedBoxGeometry map v along y, so a split texture paints top / bottom
          const tex = canvasTex(8, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h * 0.46); c.fillStyle = b; c.fillRect(0, h * 0.46, w, h); });
          const pop = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.72, 0.17, 5, 0.085), new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.25, clearcoat: 1 }));
          const stick = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.42, 0.035, 3, 0.017), matte(C.wood, 0.7));
          stick.position.y = -0.5;
          g.add(pop, stick);
          g.children.forEach((m) => (m.position.y += 0.12));
          return g;
        }

        function starfish(r = 0.42) {
          const s = new THREE.Shape();
          const n = 5, inner = r * 0.42;
          for (let i = 0; i <= n * 2; i++) {
            const a = (i / (n * 2)) * Math.PI * 2 + Math.PI / 2;
            const rr = i % 2 ? inner : r;
            const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
            if (i === 0) s.moveTo(x, y);
            else {
              const am = ((i - 0.5) / (n * 2)) * Math.PI * 2 + Math.PI / 2;
              const rm = (i % 2 ? r : inner) * 0.78 + (i % 2 ? inner : r) * 0.22;
              s.quadraticCurveTo(Math.cos(am) * rm, Math.sin(am) * rm, x, y);
            }
          }
          const geo = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4, curveSegments: 6 });
          geo.center();
          return new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#FF7A45', roughness: 0.55, clearcoat: 0.3 }));
        }

        function sunglasses() {
          const g = new THREE.Group();
          const frame = vinyl({ color: C.pink });
          const lens = new THREE.MeshPhysicalMaterial({ color: '#122047', roughness: 0.05, metalness: 0.2, clearcoat: 1, transparent: true, opacity: 0.88 });
          for (const s of [-1, 1]) {
            const rim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.038, 12, 40), frame); rim.position.x = s * 0.22;
            const l = new THREE.Mesh(new THREE.CircleGeometry(0.16, 32), lens); l.position.x = s * 0.22;
            const temple = new THREE.Mesh(new RoundedBoxGeometry(0.035, 0.035, 0.42, 2, 0.015), frame); temple.position.set(s * 0.38, 0.04, -0.2);
            g.add(rim, l, temple);
          }
          const bridge = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.025, 8, 16, Math.PI), frame); bridge.position.y = 0.04;
          g.add(bridge);
          return g;
        }

        function flipFlop() {
          const g = new THREE.Group();
          const s = new THREE.Shape();
          // footprint: wide toe, narrow waist, round heel
          s.moveTo(0, -0.42);
          s.bezierCurveTo(0.17, -0.42, 0.17, -0.18, 0.13, -0.05);
          s.bezierCurveTo(0.1, 0.06, 0.2, 0.18, 0.18, 0.3);
          s.bezierCurveTo(0.16, 0.45, -0.14, 0.47, -0.17, 0.3);
          s.bezierCurveTo(-0.19, 0.18, -0.1, 0.06, -0.13, -0.05);
          s.bezierCurveTo(-0.17, -0.18, -0.17, -0.42, 0, -0.42);
          const geo = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 16 });
          geo.center();
          const sole = new THREE.Mesh(geo, rubber(C.mint));
          const strapM = rubber(C.coral);
          for (const s2 of [-1, 1]) {
            const strap = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 8, 24, Math.PI * 0.62), strapM);
            strap.position.set(s2 * 0.02, 0.1, 0.03);
            strap.rotation.set(0, s2 * 1.1, Math.PI / 2 + (s2 > 0 ? 0 : Math.PI));
            g.add(strap);
          }
          g.add(sole);
          return g;
        }

        function watermelon() {
          const s = new THREE.Shape();
          const R = 0.5, a0 = -Math.PI / 2 - 0.5, a1 = -Math.PI / 2 + 0.5;
          s.moveTo(0, 0.12); s.lineTo(Math.cos(a0) * R, Math.sin(a0) * R + 0.12);
          s.absarc(0, 0.12, R, a0, a1, false); s.lineTo(0, 0.12);
          const geo = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 2, curveSegments: 24 });
          geo.center();
          const red = new THREE.Color(C.melon).convertSRGBToLinear(), wht = new THREE.Color('#F4F7DE').convertSRGBToLinear(), grn = new THREE.Color(C.rind).convertSRGBToLinear();
          geo.computeBoundingBox();
          const top = geo.boundingBox.max.y;
          const p = geo.attributes.position; const col = new Float32Array(p.count * 3);
          for (let i = 0; i < p.count; i++) {
            const d = Math.hypot(p.getX(i), p.getY(i) - top);
            const c = d > 0.47 ? grn : d > 0.42 ? wht : red;
            col.set([c.r, c.g, c.b], i * 3);
          }
          geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
          const g = new THREE.Group();
          g.add(new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.6 })));
          const seedM = matte('#1d1410', 0.3);
          const r = rng(9);
          for (let i = 0; i < 6; i++) {
            const sd = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), seedM);
            sd.scale.set(0.7, 1.3, 0.4);
            sd.position.set((r() - 0.5) * 0.28, top - 0.18 - r() * 0.15, 0.09);
            g.add(sd);
          }
          return g;
        }

        function iceCube() {
          return new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.34, 0.34, 4, 0.06),
            new THREE.MeshPhysicalMaterial({ color: '#CFEFFF', roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.62, ior: 1.31, specularIntensity: 1 }));
        }

        function contactShadow(w, d) {
          const tex = canvasTex(256, 256, (g, s) => {
            const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
            gr.addColorStop(0, 'rgba(5,18,60,.85)'); gr.addColorStop(0.45, 'rgba(5,18,60,.35)'); gr.addColorStop(1, 'rgba(5,18,60,0)');
            g.fillStyle = gr; g.fillRect(0, 0, s, s);
          });
          const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
          m.rotation.x = -Math.PI / 2; m.renderOrder = -1;
          return m;
        }

        /* ---------- stage ---------- */
        async function createStage(canvas, state) {
          const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
          if (!renderer.getContext()) throw new Error('no webgl');
          renderer.outputColorSpace = THREE.SRGBColorSpace;
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.05;
          renderer.shadowMap.enabled = true;
          renderer.shadowMap.type = THREE.PCFSoftShadowMap;
          const mobile = matchMedia('(pointer: coarse)').matches;
          let dpr = Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.5);
          renderer.setPixelRatio(dpr);

          const scene = new THREE.Scene();
          const pmrem = new THREE.PMREMGenerator(renderer);
          const envScene = new RoomEnvironment();
          scene.environment = pmrem.fromScene(envScene, 0.04).texture;
          envScene.dispose();
          pmrem.dispose();
          scene.environmentIntensity = 0.55;

          // lights: warm key with a tight soft shadow, cool rim, pool-blue bounce from below
          const keyPos = [4.6, 6.2, 2.8];
          const key = new THREE.DirectionalLight('#FFF0D6', 3);
          key.position.set(...keyPos);
          key.castShadow = true;
          Object.assign(key.shadow.camera, { left: -2.8, right: 2.8, top: 2.8, bottom: -2.8, near: 2, far: 20 });
          key.shadow.mapSize.set(mobile ? 768 : 1024, mobile ? 768 : 1024);
          key.shadow.bias = -0.0004; key.shadow.normalBias = 0.018; key.shadow.radius = 3;
          scene.add(key, key.target);
          const rim = new THREE.DirectionalLight('#E8F6FF', 2.2); rim.position.set(-5, 3.5, -4);
          const hemi = new THREE.HemisphereLight('#FFF6E8', '#1B4FB0', 0.7);
          const front = new THREE.DirectionalLight('#FFEBD6', 0.7); front.position.set(0, 1.5, 8);
          scene.add(rim, hemi, front);

          const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);

          // centre piece
          const spin = new THREE.Group();
          const body = new THREE.Group();
          body.position.y = -0.2;
          const ring = swimRing(1.22, 0.5, 8, C.coral, C.cream);
          const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.12, 16), vinyl({ color: C.cream }));
          valve.position.set(0, 0.5, 1.22); valve.rotation.x = 0;
          const d = duck(0.95); d.position.set(0, -0.05, 0); d.rotation.y = -0.5;
          const f = await flag();
          f.group.position.set(-1.05, 0.2, -0.55);
          f.group.rotation.set(0, 0.9, 0.08);
          body.add(ring, valve, d, f.group);
          spin.add(body);
          scene.add(spin);

          const shadow = contactShadow(4.4, 3.2);
          shadow.position.y = -1.5;
          scene.add(shadow);

          spin.visible = false;
          shadow.visible = false;

          // small side-framing elements (no center duck obstruction)
          const r = rng(77);
          const toys = [
            beachBall(), lemonSlice(), iceLolly(C.coral, C.sun), starfish(), sunglasses(), flipFlop(),
            swimRing(0.27, 0.11, 6, C.mint, C.cream), iceCube(), watermelon(), iceCube(), iceLolly(C.mint, C.pool), starfish(0.32),
          ];
          const box = new THREE.Box3(), sph = new THREE.Sphere();
          const orbit = toys.map((m, i, all) => {
            const g = new THREE.Group(); g.add(m); scene.add(g);
            box.setFromObject(m).getBoundingSphere(sph);
            const o = {
              g, a: (i / all.length) * Math.PI * 2 + r() * 0.3,
              rad: 2.9 + r() * 1.15, y: -1.35 + r() * 2.9,
              sp: (0.07 + r() * 0.08) * (r() < 0.5 ? -1 : 1), ph: r() * 6,
              rot: new THREE.Vector3((r() - 0.5) * 1.4, (r() - 0.5) * 1.4, (r() - 0.5) * 1.4),
              s: 0.56 + r() * 0.22, r0: sph.radius * 0.82,
              off: new THREE.Vector3(), vel: new THREE.Vector3(), pos: new THREE.Vector3(), cr: 0,
            };
            g.rotation.set(r() * 6, r() * 6, r() * 6);
            o.rot0 = o.rot.clone();
            return o;
          });
          scene.traverse((o) => { if (o.isMesh && !o.material.isMeshBasicMaterial) { o.castShadow = true; o.receiveShadow = true; } });

          // collisions + mouse shove (same constants as the reference)
          const tmp = new THREE.Vector3();
          const ray = new THREE.Raycaster();
          const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
          const mouse = new THREE.Vector3(99, 99, 0);
          const click = new THREE.Vector3();
          const ndc = new THREE.Vector2();
          const solids = [{ c: new THREE.Vector3(), r: 0 }, { c: new THREE.Vector3(), r: 0 }];
          const push = (o, nx, ny, nz, depth, strength) => {
            o.off.x += nx * depth; o.off.y += ny * depth; o.off.z += nz * depth;
            o.vel.x += nx * depth * strength; o.vel.y += ny * depth * strength; o.vel.z += nz * depth * strength;
            o.rot.x += (Math.random() - 0.5) * depth * 8; o.rot.z += (Math.random() - 0.5) * depth * 8;
          };

          const sm = { x: 0, y: 0 };
          let boing = 0, lastSplash = 0;
          let W = 1, H = 1;

          function resize() {
            const p = canvas.parentElement;
            W = Math.max(1, p.clientWidth); H = Math.max(1, p.clientHeight);
            renderer.setSize(W, H, false);
          }
          resize();

          // frame-time watchdog: drop the pixel ratio if we run slow
          let slow = 0;
          function render(dt, t) {
            const s = state.hero;
            const asp = W / H;
            const portrait = asp < 0.85;
            sm.x += (s.mx - sm.x) * Math.min(1, dt * 3);
            sm.y += (s.my - sm.y) * Math.min(1, dt * 3);
            const enter = easeOutBack(clamp(s.enter), 1.4);
            const exit = s.p;

            camera.position.set(sm.x * 0.6, 0.5 - sm.y * 0.3, portrait ? 14 : 10);
            camera.lookAt(0, portrait ? 0.95 : 0.25, 0);
            camera.aspect = asp; camera.updateProjectionMatrix();

            // click splash: impulse to every toy + a damped "boing" on the ring
            if (state.splash && state.splash.id !== lastSplash) {
              lastSplash = state.splash.id;
              ndc.set(state.splash.x, -state.splash.y);
              ray.setFromCamera(ndc, camera);
              if (ray.ray.intersectPlane(plane, click)) {
                for (const o of orbit) {
                  tmp.subVectors(o.pos, click); const dd = Math.max(0.4, tmp.length()); tmp.normalize();
                  const k = 2.6 / dd;
                  o.vel.addScaledVector(tmp, k * 3.2); o.vel.y += k * 1.2;
                  o.rot.x += (Math.random() - 0.5) * 8 * k; o.rot.z += (Math.random() - 0.5) * 8 * k;
                }
                boing = 1;
              }
            }
            boing *= Math.exp(-dt * 2.2);
            const wob = Math.sin(t * 18) * boing * 0.08;

            const base = (portrait ? 0.56 : 0.66);
            if (spin.visible) {
              spin.scale.set(
                Math.max(0.001, base * enter * (1 + exit * 0.5) * (1 + wob)),
                Math.max(0.001, base * enter * (1 + exit * 0.5) * (1 - wob)),
                Math.max(0.001, base * enter * (1 + exit * 0.5) * (1 + wob)));
              spin.rotation.y = t * 0.42 + sm.x * 0.7 + (1 - enter) * 4 + exit * 2.4;
              spin.rotation.x = 0.5 + sm.y * 0.15 - exit * 0.4;
              spin.rotation.z = Math.sin(t * 0.7) * 0.05;
              const drop = portrait ? 0 : -1.05;
              spin.position.y = drop + Math.sin(t * 1.25) * 0.09 + exit * 3.2;
              shadow.position.y = drop - 1.5;
              f.wave(t, 1);
              key.target.position.set(0, spin.position.y + 0.4, 0);
              key.position.set(keyPos[0], spin.position.y + 0.4 + keyPos[1], keyPos[2]);
              shadow.material.opacity = clamp(enter) * (1 - exit) * (0.8 - Math.sin(t * 1.25) * 0.15);
              shadow.scale.setScalar(base * (1 + Math.sin(t * 1.25) * 0.05));
            }

            const ps = spin.scale.x;
            solids[0].c.set(0, spin.position.y - 0.1 * ps, 0); solids[0].r = 1.7 * ps;
            solids[1].c.set(-0.6 * ps, spin.position.y + 1.6 * ps, 0); solids[1].r = 0.55 * ps;

            ndc.set(s.mx, -s.my);
            ray.setFromCamera(ndc, camera);
            if (!ray.ray.intersectPlane(plane, mouse)) mouse.set(99, 99, 0);

            const k = clamp(enter * 1.2 - 0.1);
            const scl = portrait ? 0.8 : 1;
            const damp = Math.exp(-dt * 3.2);
            const home = Math.exp(-dt * 0.9);
            for (const o of orbit) {
              const a = o.a + t * o.sp;
              const rad = o.rad * (portrait ? 0.68 : 1.15) * (0.4 + 0.6 * k) * (1 + exit * 1.6);
              o.vel.multiplyScalar(damp);
              o.off.addScaledVector(o.vel, dt).multiplyScalar(home);
              const ox = Math.cos(a) * rad * (portrait ? 0.95 : 1.28);
              let oy = (o.y + Math.sin(t * 0.9 + o.ph) * 0.18) * (portrait ? 1.35 : 1) + exit * 2;
              if (Math.abs(ox) < 2.25 && Math.abs(oy) < 0.95) {
                oy = oy >= 0 ? 1.05 : -1.05;
              }
              o.pos.set(ox, oy, Math.sin(a) * rad * 0.45 - 0.9).add(o.off);
              o.cr = o.r0 * o.s * k * scl;
            }
            if (k > 0.2 && exit < 0.6) {
              for (let pass = 0; pass < 2; pass++) {
                for (let i = 0; i < orbit.length; i++) {
                  const A = orbit[i];
                  for (let j = i + 1; j < orbit.length; j++) {
                    const B = orbit[j];
                    tmp.subVectors(A.pos, B.pos);
                    const dd = tmp.length(), min = A.cr + B.cr;
                    if (dd < min && dd > 1e-4) {
                      tmp.divideScalar(dd);
                      const depth = (min - dd) * 0.5;
                      push(A, tmp.x, tmp.y, tmp.z, depth, 7); push(B, -tmp.x, -tmp.y, -tmp.z, depth, 7);
                      A.pos.addScaledVector(tmp, depth); B.pos.addScaledVector(tmp, -depth);
                    }
                  }
                  if (pass === 0) {
                    tmp.subVectors(A.pos, mouse); tmp.z = 0;
                    const dd = tmp.length(), min = A.cr + 0.55;
                    if (dd < min && dd > 1e-4) { tmp.divideScalar(dd); push(A, tmp.x, tmp.y, 0, (min - dd) * 0.6, 14); }
                  }
                }
              }
            }
            for (const o of orbit) {
              o.g.position.copy(o.pos);
              o.g.rotation.x += o.rot.x * dt; o.g.rotation.y += o.rot.y * dt; o.g.rotation.z += o.rot.z * dt;
              o.rot.lerp(o.rot0, 1 - Math.exp(-dt * 0.6));
              o.g.scale.setScalar(Math.max(0.001, o.s * k * scl));
            }

            renderer.render(scene, camera);

            if (dt > 0.034) slow++; else slow = Math.max(0, slow - 1);
            if (slow > 40 && dpr > 1) { dpr = Math.max(1, dpr - 0.5); renderer.setPixelRatio(dpr); resize(); slow = 0; }
          }

          return {
            resize,
            render,
            dispose() { renderer.dispose(); },
          };
        }

        return { createStage };
        })();
        const __m_pool = (() => {
        /* PLOUF — pool floor backdrop. One fullscreen fragment shader on its own small canvas (rendered at ~half res):
         *   - 64 px pool tiles whose grout lines wobble with the water,
         *   - moving caustic light (iterated-sine "tileable water caustic" idea),
         *   - up to 4 click ripples (expanding rings that also bend the tiles).
         * Returns { resize(), render(t), ripple(x, y) } — x/y in CSS px relative to the canvas. Throws if WebGL is missing. */


        const frag = /* glsl */`
        precision highp float;
        uniform float uTime;
        uniform vec2 uRes;      // canvas size in CSS px
        uniform vec4 uRip[4];   // xy = centre (CSS px, y down), z = start time, w = 1 if live
        uniform vec3 uDeep, uPool, uTile, uLight;
        varying vec2 vUv;

        float caustic(vec2 uv, float t) {
          vec2 p = mod(uv * 6.28318, 6.28318) - 250.0;
          vec2 i = p; float c = 1.0; float inten = 0.005;
          for (int n = 0; n < 5; n++) {
            float tt = t * (1.0 - (3.5 / float(n + 1)));
            i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
            c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
          }
          c /= 5.0; c = 1.17 - pow(c, 1.4);
          return clamp(pow(abs(c), 8.0), 0.0, 1.0);
        }

        void main() {
          vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;   // CSS px, y down
          float t = uTime;

          // click ripples: ring height + radial push
          float ring = 0.0; vec2 bend = vec2(0.0);
          for (int k = 0; k < 4; k++) {
            if (uRip[k].w < 0.5) continue;
            float age = t - uRip[k].z;
            if (age < 0.0 || age > 3.0) continue;
            vec2 d = px - uRip[k].xy; float r = length(d);
            float front = (r - age * 420.0) / 26.0;
            float h = exp(-front * front) * exp(-age * 1.3);
            ring += h;
            bend += (r > 0.0 ? d / r : vec2(0.0)) * h * 10.0;
          }

          // water wobble on the tile grid
          vec2 q = px + vec2(sin(px.y * 0.018 + t * 1.1), cos(px.x * 0.016 - t * 0.9)) * 3.5 + bend;
          vec2 g = abs(fract(q / 64.0) - 0.5) * 64.0;              // distance to tile centre
          float grout = smoothstep(29.2, 31.2, max(g.x, g.y));      // 1 on the grout lines

          // depth gradient: lighter near the top (shallow end), deeper at the bottom
          float y = vUv.y;
          vec3 col = mix(uDeep, uPool, smoothstep(0.0, 0.85, y));
          col = mix(col, uTile, grout * 0.38);

          // caustics: two scales, drift slowly
          vec2 cu = px / 340.0 + vec2(t * 0.02, -t * 0.015) + bend / 340.0;
          float c = caustic(cu, t * 0.45) * 0.75 + caustic(cu * 1.7 + 3.1, t * 0.38) * 0.35;
          col += uLight * c * (0.24 + 0.14 * y);
          col += uLight * ring * 0.35;

          gl_FragColor = vec4(col, 1.0);
        }`;

        function createPool(canvas) {
          const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'low-power' });
          if (!renderer.getContext()) throw new Error('no webgl');
          renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // colours below are already sRGB
          const coarse = matchMedia('(pointer: coarse)').matches;
          renderer.setPixelRatio(coarse ? 0.45 : 0.55);

          const hex = (h) => new THREE.Color().setHex(parseInt(h.slice(1), 16), THREE.LinearSRGBColorSpace);
          const css = getComputedStyle(document.documentElement);
          const v = (n, d) => (css.getPropertyValue(n).trim() || d);
          const uniforms = {
            uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) },
            uRip: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, -9, 0)) },
            uDeep: { value: hex('#134AB3') }, uPool: { value: hex(v('--pool', '#1B5FD0')) },
            uTile: { value: hex('#0E3A8F') }, uLight: { value: hex('#CFF4FF') },
          };
          const scene = new THREE.Scene();
          const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
          scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
            uniforms, fragmentShader: frag,
            vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
            depthTest: false, depthWrite: false,
          })));

          function resize() {
            const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight);
            renderer.setSize(w, h, false);
            uniforms.uRes.value.set(w, h);
          }
          resize();
          let slot = 0;
          return {
            resize,
            render(t) { uniforms.uTime.value = t; renderer.render(scene, cam); },
            ripple(x, y) { uniforms.uRip.value[slot].set(x, y, uniforms.uTime.value, 1); slot = (slot + 1) % 4; },
            dispose() { renderer.dispose(); },
          };
        }

        return { createPool };
        })();
        /* PLOUF — hero orchestration.
         *
         * First-load motion = bar-topas.ch revealIntro(), without its loader. Times are seconds from start (t0 = fonts + 3D ready):
         *   0.10  curtain: 5 panels yPercent → -101, 1.1 s, stagger .07, expo.inOut     (reference: .25)
         *   0.00  3D canvas fades in, .9 s power2.out
         *   0.40  wordmark letters rise from yPercent 120, rotation ±12° alternating, 1.3 s, stagger .06, back.out(1.6)
         *   0.55  state.hero.enter 0 → 1, 1.8 s power2.out  (gl.js: ring scales in with easeOutBack(1.4) + unwinds 4 rad)
         *   0.75  lane rope items drop from y -30, stagger .08          (all expo.out unless noted)
         *   0.80  droplet accent falls from yPercent -300, .9 s bounce.out
         *   0.85  foot (tagline) rises from y 40, stagger .12
         *   0.95  stamp spins in from scale 0 / -180°, 1.2 s back.out(1.7); top bar items drop from y -60, stagger .08
         *   1.25  scroll hint fades up
         * Scroll (hero top → hero bottom, scrubbed): title y +25vh & scale .86, pool bg rotate 6° scale 1.2,
         *   UI fades out by 45 %, state.hero.p drives the 3D exit. Top-bar badge tilts with scroll velocity.
         * Interactions: mouse shoves toys (gl.js), click anywhere in the hero = splash (toys kicked + pool ripple),
         *   badge click replays the whole entrance (curtain drops back down first), magnetic buttons, custom cursor. */
        const { createStage } = __m_gl;
        const { createPool } = __m_pool;

        const { gsap, ScrollTrigger } = window;
        const root = document.documentElement;
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const $ = (s, el = document) => el.querySelector(s);
        const $$ = (s, el = document) => [...el.querySelectorAll(s)];

        const state = (window.__plouf = { hero: { p: 0, mx: 0, my: 0, enter: 0 }, splash: null });

        /* ---------- title fit: the word fills the width, never taller than ~56 % of the hero ---------- */
        const word = $('#word'), title = $('#title'), hero = $('.hero');
        // embed-safe: the page area this hero owns (hero + band + after). Fixed chrome only shows while it's on screen.
        const ploufRoot = $('#ploufRoot'), topbar = $('#topbar');
        const inRoot = (y) => { const r = ploufRoot.getBoundingClientRect(); return y >= r.top && y <= r.bottom; };
        function fitTitle() {
          // measured untransformed (offset*), so it works mid-animation and mid-scroll.
          // Box = word + the droplet that sticks .2em above it; it must fit between the lane rope and the foot.
          word.style.fontSize = '100px';
          const w = word.offsetWidth, h = word.offsetHeight + 20; // +20 = droplet above the letters at 100px
          const W = hero.clientWidth, H = hero.clientHeight;
          const portrait = W / H < 0.85;
          const rope = $('#rope'), foot = $('#foot');
          const top = rope.offsetTop + rope.offsetHeight + (portrait ? 28 : 18);
          const bottom = portrait ? Math.min(H * 0.68, foot.offsetTop - 28) : Math.min(H * 0.86, foot.offsetTop - 14);
          const k = Math.min((W * (portrait ? 0.9 : 0.86)) / w, Math.min(H * 0.56, bottom - top) / h);
          word.style.fontSize = `${(100 * k).toFixed(1)}px`;
          // centre the word+droplet box in the free band; the droplet shifts the word down by half its 20px allowance
          title.style.top = `${((top + bottom) / 2 + 10 * k).toFixed(1)}px`;
        }

        /* ---------- WebGL: 3D stage + pool backdrop (each falls back on its own) ---------- */
        let stage = null, pool = null;
        async function initGL() {
          const poolCanvas = $('#pool');
          const glCanvas = $('#gl');
          try {
            pool = createPool(poolCanvas);
            if (!alive) { pool?.dispose?.(); pool = null; return; }
            cleanups.push(() => { pool?.dispose?.(); pool = null; });
          } catch (e) { pool = null; }
          try {
            stage = await createStage(glCanvas, state);
            if (!alive) { stage?.dispose?.(); stage = null; return; }
            cleanups.push(() => { stage?.dispose?.(); stage = null; });
          } catch (e) { console.warn('[plouf] 3D unavailable', e); stage = null; root.classList.add('no-gl'); state.hero.enter = 1; }
        }

        /* ---------- smooth scroll ---------- */
        let lenis = null;
        let scrollCtx = null;
        function initScroll() {
          gsap.registerPlugin(ScrollTrigger);
          scrollCtx = gsap.context(() => {
            if (window.Lenis && !reduced) {
              lenis = new window.Lenis({ lerp: 0.1 });
              lenis.on('scroll', ScrollTrigger.update);
              const onLenisTick = (t) => lenis?.raf(t * 1000);
              gsap.ticker.add(onLenisTick);
              cleanups.push(() => { gsap.ticker.remove(onLenisTick); lenis?.destroy?.(); lenis = null; });
              gsap.ticker.lagSmoothing(0);
              lenis.stop();
            }
            if (reduced) return;
            const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
            ScrollTrigger.create({ ...st, onUpdate: (s) => (state.hero.p = s.progress) });
            gsap.to(title, { y: () => innerHeight * 0.25, scale: 0.86, ease: 'none', scrollTrigger: { ...st, invalidateOnRefresh: true } });
            gsap.to($('#heroBg'), { rotate: 6, scale: 1.2, ease: 'none', scrollTrigger: st });
            gsap.to($$('#rope, #foot, #scrollHint, #stamp'), { opacity: 0, y: -40, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: '45% top', scrub: true } });
            $$('.ribbon-track').forEach((tr) => {
              const sp = +tr.dataset.speed || 1;
              gsap.fromTo(tr, { xPercent: sp > 0 ? -25 : 0 }, { xPercent: sp > 0 ? 0 : -25, ease: 'none', scrollTrigger: { trigger: $('.band'), start: 'top bottom', end: 'bottom top', scrub: true } });
            });
            // top-bar badge leans with scroll speed
            const badge = $('#badge');
            const rot = gsap.quickTo(badge, 'rotation', { duration: 0.6, ease: 'power3' });
            ScrollTrigger.create({ onUpdate: (s) => rot(gsap.utils.clamp(-20, 20, s.getVelocity() / 120)) });
          }, rootEl);
          cleanups.push(() => scrollCtx?.revert());
        }

        /* ---------- the entrance ---------- */
        let intro = null;
        const letters = $$('.li');
        function playIntro() {
          if (intro) intro.kill();
          root.classList.add('is-pre');
          lenis?.stop();
          const tl = (intro = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => { root.classList.remove('is-pre'); lenis?.start(); } }));
          gsap.set($('#curtain'), { display: 'flex' });
          tl.fromTo($$('#curtain span'), { yPercent: 0 }, { yPercent: -101, duration: 1.1, stagger: 0.07, ease: 'expo.inOut' }, 0.1)
            .set($('#curtain'), { display: 'none' })
            .fromTo($('#gl'), { opacity: 0 }, { opacity: 1, duration: 0.9, ease: 'power2.out' }, 0)
            .fromTo(letters, { yPercent: 120, rotation: (k) => (k % 2 ? 12 : -12) }, { yPercent: 0, rotation: 0, duration: 1.3, stagger: 0.06, ease: 'back.out(1.6)' }, 0.4)
            .fromTo(state.hero, { enter: 0 }, { enter: 1, duration: 1.8, ease: 'power2.out' }, 0.55)
            .fromTo($$('#rope > *'), { y: -30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.9 }, 0.75)
            .fromTo($('#drop'), { yPercent: -300, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'bounce.out' }, 0.8)
            .fromTo($$('#foot > *'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1 }, 0.85)
            .fromTo($('#stamp'), { scale: 0, rotation: -180 }, { scale: 1, rotation: 0, duration: 1.2, ease: 'back.out(1.7)' }, 0.95)
            .fromTo($$('#topbar > *'), { y: -60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.9 }, 0.95)
            .fromTo($('#scrollHint'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 1.25);
          return tl;
        }

        /* Badge = replay: scroll home, curtain drops back down, then the entrance runs again. */
        function replay() {
          if (reduced) return;
          if (intro) intro.kill();
          // back to the hero's own top, only if the page is past it
          const top = ploufRoot.getBoundingClientRect().top;
          if (top < 0) lenis ? lenis.scrollTo(scrollY + top, { immediate: true, force: true }) : scrollTo(0, scrollY + top);
          gsap.set($('#curtain'), { display: 'flex' });
          gsap.fromTo($$('#curtain span'), { yPercent: 101 }, { yPercent: 0, duration: 0.6, stagger: 0.05, ease: 'expo.in', onComplete: () => { if (stage) state.hero.enter = 0; playIntro(); } });
          intro = null;
        }

        function showStatic() {
          gsap.set($('#curtain'), { display: 'none' });
          gsap.set($('#gl'), { opacity: 1 });
          state.hero.enter = 1;
          root.classList.remove('is-pre');
        }

        /* ---------- pointer: 3D look, cursor, splash, magnets ---------- */
        function initPointer() {
          addEventListener('pointermove', (e) => {
            state.hero.mx = (e.clientX / innerWidth) * 2 - 1;
            state.hero.my = (e.clientY / innerHeight) * 2 - 1;
          }, { passive: true });

          let sid = 0;
          hero.addEventListener('pointerdown', (e) => {
            if (e.target.closest('a, button')) return;
            const vr = $('#view').getBoundingClientRect();
            state.hero.mx = ((e.clientX - vr.left) / vr.width) * 2 - 1;
            state.hero.my = ((e.clientY - vr.top) / vr.height) * 2 - 1;
            state.splash = { id: ++sid, x: state.hero.mx, y: state.hero.my };
            if (pool) { const pr = $('#pool').getBoundingClientRect(); pool.ripple(e.clientX - pr.left, e.clientY - pr.top); }
          });

          $('#badge').addEventListener('click', (e) => { e.preventDefault(); replay(); });
          $('#modeExit')?.addEventListener('click', (e) => { e.preventDefault(); onExitPlay?.(); });
          $('.pass').addEventListener('click', (e) => { if (e.currentTarget.getAttribute('href') === '#') e.preventDefault(); });

          const fine = matchMedia('(pointer: fine) and (hover: hover)').matches;
          if (!fine || reduced) return;
          root.classList.add('has-cursor');
          const cur = $('#cursor'), lab = $('#cursorLab');
          const qx = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' });
          const qy = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });
          gsap.set(cur, { x: innerWidth / 2, y: innerHeight / 2 });
          addEventListener('pointermove', (e) => { cur.classList.toggle('is-on', inRoot(e.clientY)); qx(e.clientX); qy(e.clientY); });
          document.addEventListener('pointerleave', () => cur.classList.remove('is-on'));
          addEventListener('pointerdown', () => cur.classList.add('is-down'));
          addEventListener('pointerup', () => cur.classList.remove('is-down'));
          document.addEventListener('pointerover', (e) => {
            const link = e.target.closest('a, button');
            const view = !link && e.target.closest('.hero');
            cur.classList.toggle('is-hover', !!link);
            cur.classList.toggle('is-splash', !!view);
            lab.textContent = link ? link.dataset.cursor || 'go' : view ? 'click to splash' : '';
          });
          $$('.pass, #badge').forEach((el) => {
            const mx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
            const my = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
            el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); mx((e.clientX - (r.left + r.width / 2)) * 0.28); my((e.clientY - (r.top + r.height / 2)) * 0.32); });
            el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }));
          });
        }

        /* ---------- status pill: the water temperature drifts a little ---------- */
        function initReadout() {
          const top = $('#statusTemp');
          let temp = 24.6;
          setInterval(() => { temp = Math.round(gsap.utils.clamp(24.1, 25.2, temp + (Math.random() - 0.5) * 0.2) * 10) / 10; top.textContent = temp.toFixed(1); }, 3200);
        }

        /* ---------- render loop (stops drawing once the hero has scrolled away or tab hidden) ---------- */
        function initLoop() {
          let last = performance.now() / 1000, t = 0, poolRevealed = false;
          const poolEl = $('#pool');
          const onFrame = () => {
            if (!alive) return;
            const now = performance.now() / 1000;
            const dt = Math.min(0.05, now - last); last = now;
            if (D.hidden) return;
            t += reduced ? 0 : dt;
            const rr = ploufRoot.getBoundingClientRect();
            topbar.style.visibility = rr.top < 80 && rr.bottom > 60 ? 'visible' : 'hidden';
            if (state.hero.p >= 0.999 || rr.bottom <= 0) return;
            stage?.render(reduced ? 0.016 : dt, reduced ? 2 : t);
            if (pool) {
              pool.render(reduced ? 4 : t);
              if (!poolRevealed && poolEl) {
                poolEl.style.opacity = '1';
                poolRevealed = true;
              }
            }
          };
          gsap.ticker.add(onFrame);
          cleanups.push(() => { gsap.ticker.remove(onFrame); intro?.kill(); });
          let rz = 0;
          addEventListener('resize', () => {
            fitTitle(); stage?.resize(); pool?.resize();
            clearTimeout(rz); rz = setTimeout(() => { if (alive) ScrollTrigger.refresh(); }, 200);
          });
        }

        async function boot() {
          const fonts = Promise.race([document.fonts?.ready || Promise.resolve(), new Promise((r) => setTimeout(r, 3000))]);
          await fonts;
          fitTitle();
          await initGL();
          initScroll();
          initPointer();
          initReadout();
          initLoop();
          ScrollTrigger.refresh();
          // two calm frames so the first animated frame isn't a shader-compile hitch
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          if (reduced) showStatic(); else playIntro();
        }
        boot();
      }
  ]
  modules.forEach((m) => m().catch((e) => console.error('[PoolHeaderPlouf] ' + ((e && e.stack) || e))))

  return () => {
    alive = false
    timers.forEach((id) => { G.clearTimeout(id); G.clearInterval(id) })
    cleanups.forEach((f) => f())
    // Replace canvas elements with clean clones before releasing old WebGL contexts
    // so React StrictMode re-mounts never inherit a poisoned lost-context canvas.
    rootEl.querySelectorAll('canvas').forEach((c) => {
      const fresh = c.cloneNode(false)
      fresh.removeAttribute('style')
      c.replaceWith(fresh)
      try { (c.getContext('webgl2') || c.getContext('webgl'))?.getExtension('WEBGL_lose_context')?.loseContext() } catch (_) {}
    })
  }
}
