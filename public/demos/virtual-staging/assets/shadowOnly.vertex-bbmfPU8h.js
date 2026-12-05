import{S as e}from"./index-Dc7YwJkb.js";import{b as a,a as t,i as r,c as l,d as s}from"./bakedVertexAnimation-D_gVoE3Z.js";import{i as c}from"./instancesDeclaration-CfMKpikq.js";import{s as d}from"./sceneVertexDeclaration-CTNcnyOM.js";import{s as f}from"./sceneUboDeclaration-Bv05meyR.js";import{c as m,a as V}from"./clipPlaneVertex-C0NTI0nX.js";import{l as p}from"./logDepthDeclaration-Jg4LzSIf.js";import{f as x,a as S}from"./fogVertex-DLeZWvP2.js";import{l as h,a as u}from"./lightUboDeclaration-BhfBBWj6.js";import{l as v}from"./logDepthVertex-CnxHX3_e.js";import{s as D}from"./shadowsVertex-BOsDYd1k.js";const o="shadowOnlyVertexShader",n=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
#include<__decl__sceneVertex>
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;e.ShadersStore[o]||(e.ShadersStore[o]=n);const g=[a,t,c,d,f,m,p,x,h,u,r,l,s,V,v,S,D];for(const i of g)e.IncludesShadersStore[i.name]||(e.IncludesShadersStore[i.name]=i.shader);const C={name:o,shader:n};export{C as shadowOnlyVertexShader};
