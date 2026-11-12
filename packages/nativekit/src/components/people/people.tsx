import { Box as View } from "../../ui/box";
import React, { useMemo } from "react";
import { Pressable, type ImageSourcePropType } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText, Card } from "../layouts/surface";
import { Avatar, type AvatarStatus } from "./polish";
import { TextField } from "../inputs/inputs";
import { StatusBadge } from "../data-display/data";
export interface PersonDisplay {
  id:string;name:string;subtitle?:string;roleLabel?:string;
  image?:ImageSourcePropType;status?:AvatarStatus;disabled?:boolean;
}
/** Dense but accessible overlapping people; overflow has a real callback. */
export function AvatarGroup({people,maxVisible=4,size=42,overlap=12,onPersonPress,onOverflowPress}:{
  people:readonly PersonDisplay[];maxVisible?:number;size?:number;overlap?:number;
  onPersonPress?:(person:PersonDisplay)=>void;onOverflowPress?:()=>void;
}) {
 const t=useNativeKitTheme();
 const visible=Math.max(0,Math.floor(maxVisible));
 const list=people.slice(0,visible),extra=Math.max(0,people.length-list.length);
 return <View accessibilityLabel={people.length+" people"} style={{flexDirection:"row",alignItems:"center"}}>
   {list.map((p,i)=>{
     const block=<Avatar name={p.name} image={p.image} status={p.status} size={size}/>;
     return <View key={p.id} style={{marginLeft:i?-Math.min(overlap,size*.42):0,
       zIndex:list.length-i,borderWidth:2,borderColor:t.colors.surface,borderRadius:size/2}}>
       {onPersonPress?<Pressable onPress={()=>onPersonPress(p)} accessibilityRole="button"
         accessibilityLabel={"View "+p.name} hitSlop={6}>{block}</Pressable>:block}
     </View>;
   })}
   {extra>0?<Pressable disabled={!onOverflowPress} onPress={onOverflowPress}
     accessibilityRole="button" accessibilityLabel={"View "+extra+" more people"}
     style={{width:size,height:size,borderRadius:size/2,backgroundColor:t.colors.secondary,
       borderWidth:2,borderColor:t.colors.surface,marginLeft:list.length?-Math.min(overlap,size*.42):0,
       alignItems:"center",justifyContent:"center"}}>
     <NKText variant="caption" style={{color:t.colors.onSecondary}}>+{extra}</NKText>
   </Pressable>:null}
 </View>;
}
export function PersonCard({person,onPress,selected=false,description,action}:{
  person:PersonDisplay;onPress?:(person:PersonDisplay)=>void;
  selected?:boolean;description?:string;action?:React.ReactNode;
}) {
 const t=useNativeKitTheme();
 return <Card variant={onPress?"selectable":"outlined"} selected={selected}
   disabled={person.disabled} onPress={onPress?()=>onPress(person):undefined}>
   <View style={{flexDirection:"row",alignItems:"center",gap:t.spacing.md}}>
     <Avatar name={person.name} image={person.image} status={person.status} size={48}/>
     <View style={{flex:1,gap:3}}>
       <NKText variant="label" numberOfLines={1}>{person.name}</NKText>
       {person.subtitle?<NKText variant="caption" tone="muted" numberOfLines={2}>
         {person.subtitle}</NKText>:null}
       {description?<NKText variant="caption" tone="muted">{description}</NKText>:null}
     </View>
     {person.roleLabel?<StatusBadge label={person.roleLabel} tone="neutral" size="sm"/>:null}
     {action}
   </View>
 </Card>;
}
/** Generic, in-memory presentation; host owns directory paging, roles and authorization. */
export function PeopleDirectory({people,query,onQueryChange,onPersonPress,emptyMessage="No matching people",
  selectedIds,onSelectionChange}:{
  people:readonly PersonDisplay[];query:string;onQueryChange:(value:string)=>void;
  onPersonPress?:(person:PersonDisplay)=>void;emptyMessage?:string;
  selectedIds?:readonly string[];onSelectionChange?:(ids:string[])=>void;
}) {
 const t=useNativeKitTheme();
 const filtered=useMemo(()=>{
  const q=query.trim().toLocaleLowerCase();return !q?people:
    people.filter(p=>[p.name,p.subtitle,p.roleLabel].some(v=>v?.toLocaleLowerCase().includes(q)));
 },[people,query]);
 const toggle=(p:PersonDisplay)=>{
   if(onSelectionChange&&selectedIds){
     onSelectionChange(selectedIds.includes(p.id)?selectedIds.filter(id=>id!==p.id):[...selectedIds,p.id]);
   } else onPersonPress?.(p);
 };
 return <View style={{gap:t.spacing.sm}}>
   <TextField label="Search people" value={query} onChangeText={onQueryChange}
     placeholder="Search name, role or description" />
   <NKText variant="caption" tone="muted">{filtered.length} people shown</NKText>
   {filtered.length?filtered.map(p=><PersonCard key={p.id} person={p}
     selected={selectedIds?.includes(p.id)} onPress={toggle}/>)
     :<View style={{padding:t.spacing.lg}}><NKText tone="muted">{emptyMessage}</NKText></View>}
 </View>;
}
