/** Original UVSE vector logo from the user-supplied uvse.svg.
 * Geometry retained exactly; all fill colors are resolved at runtime.
 */
import React from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { NKText, useNativeKitTheme, type BrandIdentity } from "@uvse/nativekit";
export const ORIGINAL_UVSE_BLUE="#00ABE7";
const logoPaths=["M826.005 794.113C863.51 654.447 1007.38 571.562 1147.35 608.986C1287.32 646.409 1370.39 789.969 1332.88 929.635C1315.67 993.742 1276.04 1045.88 1224.67 1079.92C1316.03 1140.4 1362.94 1254.38 1332.99 1365.89C1295.49 1505.55 1151.62 1588.44 1011.65 1551.01C871.679 1513.59 788.615 1370.03 826.119 1230.36C843.334 1166.26 882.96 1114.12 934.331 1080.08C842.972 1019.6 796.063 905.618 826.005 794.113ZM1189.47 1099.55C1152.65 1116.55 1111.77 1125.13 1069.84 1123.56L1069.77 1123.81C996.379 1127.9 930.66 1178.24 910.598 1252.95C885.595 1346.06 940.972 1441.77 1034.28 1466.72C1127.6 1491.67 1223.51 1436.41 1248.52 1343.3C1268.58 1268.59 1236.89 1192.21 1175.37 1152.05L1189.47 1099.55ZM1124.72 693.282C1031.4 668.333 935.487 723.589 910.484 816.7C890.421 891.412 922.112 967.792 983.626 1007.95L969.529 1060.44C1006.34 1043.45 1047.23 1034.87 1089.16 1036.44L1089.23 1036.18C1162.62 1032.1 1228.34 981.76 1248.4 907.048C1273.4 813.938 1218.03 718.232 1124.72 693.282Z","M1580 1305C1580 1437.61 1527.32 1564.79 1433.55 1658.55C1339.79 1752.32 1212.61 1805 1080 1805C947.392 1805 820.214 1752.32 726.446 1658.55C633.411 1565.52 580.826 1439.59 580.01 1308.11L580 1305V855C580 722.392 632.678 595.214 726.446 501.446C820.214 407.678 947.392 355 1080 355C1212.61 355 1339.79 407.678 1433.55 501.446C1527.32 595.214 1580 722.392 1580 855V1305ZM1489.99 852.452C1489.32 744.633 1446.2 641.375 1369.91 565.086C1293.02 488.196 1188.74 445 1080 445C971.261 445 866.976 488.196 790.086 565.086C713.797 641.375 670.677 744.633 670.008 852.452L670 855V1305L670.008 1307.55C670.677 1415.37 713.797 1518.62 790.086 1594.91C866.976 1671.8 971.261 1715 1080 1715C1188.74 1715 1293.02 1671.8 1369.91 1594.91C1446.2 1518.62 1489.32 1415.37 1489.99 1307.55L1490 1305V855L1489.99 852.452Z"];
const circles=[{"cx":1130,"cy":1248,"r":50},{"cx":1030,"cy":913,"r":50}];
export type UVSELogoTone="primary"|"foreground"|"original"|"white"|"black";
export function UVSESymbol({size=64,tone="primary",color,style,accessibleLabel="UVSE logo"}:{
  size?:number;tone?:UVSELogoTone;color?:string;
  style?:StyleProp<ViewStyle>;accessibleLabel?:string;
}) {
  const t=useNativeKitTheme();
  const fill=color ?? (tone==="foreground"?t.colors.foreground
    :tone==="original"?ORIGINAL_UVSE_BLUE
    :tone==="white"?"#FFFFFF":tone==="black"?"#000000":t.colors.primary);
  return <View accessible accessibilityRole="image" accessibilityLabel={accessibleLabel}
    style={[{width:size,height:size,justifyContent:"center",alignItems:"center"},style]}>
    <Svg width={size} height={size} viewBox="525 320 1110 1510" pointerEvents="none">
      {circles.map((c,i)=><Circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill={fill}/>)}
      {logoPaths.map((d,i)=><Path key={i} d={d} fill={fill}
        fillRule="evenodd" clipRule="evenodd"/>)}
    </Svg>
  </View>;
}
export function UVSELogoLockup({name="UVSE",tagline,size=58,color,layout="horizontal"}:{
  name?:string;tagline?:string;size?:number;color?:string;layout?:"horizontal"|"vertical";
}) {
  const t=useNativeKitTheme();
  return <View style={{flexDirection:layout==="horizontal"?"row":"column",
    alignItems:"center",gap:t.spacing.sm}}>
    <UVSESymbol size={size} color={color}/>
    <View style={{alignItems:layout==="vertical"?"center":"flex-start",gap:3}}>
      <NKText variant="heading" style={{fontSize:Math.max(16,size*0.4),color:color??t.colors.foreground}}>
        {name}
      </NKText>
      {tagline?<NKText tone="muted" variant="caption">{tagline}</NKText>:null}
    </View>
  </View>;
}
/** App-owned brand configuration. No tenant company is overridden without consent. */
export function makeUVSEIdentity({name="UVSE",tagline}:{
  name?:string;tagline?:string;
}={}):BrandIdentity {
  return {name,tagline,shortName:"M",
    logoRenderer:({size,color})=><UVSESymbol size={size} color={color} />};
}
