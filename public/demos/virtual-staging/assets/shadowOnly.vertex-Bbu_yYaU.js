import{S as e}from"./index-Dc7YwJkb.js";import{b as a,a as r,i as o,c as s,d as l}from"./bakedVertexAnimation-RPGm0i43.js";import{i as c}from"./instancesDeclaration-CV6eTlzp.js";import{s as d}from"./sceneUboDeclaration-CBTPF21Z.js";import{c as f,a as S}from"./clipPlaneVertex-CXd8eaTx.js";import{l as m}from"./logDepthDeclaration-DKkn-HSw.js";import{f as x,a as u}from"./fogVertex-BoWgyR7l.js";import{l as p}from"./lightVxFragmentDeclaration-BXTDOBqn.js";import{l as L,s as V}from"./shadowsVertex-mKW_GAxh.js";import{l as W}from"./logDepthVertex-C2CbUFha.js";const t="shadowOnlyVertexShader",n=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
#include<sceneUboDeclaration>
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=scene.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#define CUSTOM_VERTEX_MAIN_END
}
`;e.ShadersStoreWGSL[t]||(e.ShadersStoreWGSL[t]=n);const v=[a,r,c,d,f,m,x,p,L,o,s,l,S,W,u,V];for(const i of v)e.IncludesShadersStoreWGSL[i.name]||(e.IncludesShadersStoreWGSL[i.name]=i.shader);const N={name:t,shader:n};export{N as shadowOnlyVertexShaderWGSL};
