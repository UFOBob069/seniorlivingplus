import { ImageResponse } from 'next/og';
import { site } from '@/content/site';
export const alt = `${site.name}. ${site.tagline}`;
export const size = {width:1200,height:630};
export const contentType = 'image/png';
export const dynamic = 'force-static';
export default function Image(){return new ImageResponse(<div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'center',padding:88,background:'#FBF8F3',color:'#1F3A5F',borderBottom:'18px solid #14686A'}}><div style={{display:'flex',fontSize:80,fontWeight:700,letterSpacing:-3}}>Senior Living <span style={{color:'#14686A',marginLeft:22}}>Plus</span></div><div style={{fontSize:34,marginTop:18,color:'#1A1A1A'}}>{site.tagline}</div><div style={{marginTop:85,fontSize:27,color:'#14686A'}}>Custom software. More efficient teams. Clear, fixed prices.</div></div>,size);}
