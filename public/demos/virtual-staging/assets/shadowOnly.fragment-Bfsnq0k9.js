import{S as e}from"./index-Dc7YwJkb.js";import{s as r}from"./sceneUboDeclaration-CBTPF21Z.js";import{h as i}from"./helperFunctions-B6ZfQ4HP.js";import{l as t,s as l}from"./shadowsFragmentFunctions-CWsSu_k9.js";import{l as s}from"./lightsFragmentFunctions-Ds_2iAjj.js";import{c,a as f}from"./clipPlaneFragment-DbeVsLK2.js";import{l as m}from"./logDepthDeclaration-DKkn-HSw.js";import{f as g,a as d}from"./fogFragment-BXVlPNT9.js";import{l as S}from"./lightFragment-BM2svrxn.js";import{l as h}from"./logDepthFragment-C50RVn9s.js";const n="shadowOnlyPixelShader",o=`#include<sceneUboDeclaration>
uniform alpha: f32;uniform shadowColor: vec3f;varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var glossiness: f32=0.;var aggShadow: f32=0.;var numLights: f32=0.;
#include<lightFragment>[0..1]
var color: vec4f= vec4f(uniforms.shadowColor,(1.0-clamp(shadow,0.,1.))*uniforms.alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;e.ShadersStoreWGSL[n]||(e.ShadersStoreWGSL[n]=o);const u=[r,i,t,s,l,c,m,g,f,S,h,d];for(const a of u)e.IncludesShadersStoreWGSL[a.name]||(e.IncludesShadersStoreWGSL[a.name]=a.shader);const w={name:n,shader:o};export{w as shadowOnlyPixelShaderWGSL};
