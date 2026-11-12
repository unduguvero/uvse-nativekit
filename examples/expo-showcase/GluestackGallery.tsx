import React, { useState } from "react";
import { useWindowDimensions } from "react-native";
import { Bookmark, BookmarkCheck, CheckCircle2, ShieldCheck, UsersRound, Wallet } from "lucide-react-native";
import { StateIcon, StateIconButton } from "@uvse/nativekit-icons";
import { useToast } from "@uvse/nativekit";
import { Box } from "@uvse/nativekit/ui/box";
import { Card } from "@uvse/nativekit/ui/card";
import { Text } from "@uvse/nativekit/ui/text";
import { HStack } from "@uvse/nativekit/ui/hstack";
import { VStack } from "@uvse/nativekit/ui/vstack";
import { Button, ButtonText } from "@uvse/nativekit/ui/button";
import { Input, InputField } from "@uvse/nativekit/ui/input";
import { Switch } from "@uvse/nativekit/ui/switch";
import { Badge, BadgeText } from "@uvse/nativekit/ui/badge";
import { Checkbox, CheckboxIndicator, CheckboxLabel } from "@uvse/nativekit/ui/checkbox";
import { Progress, ProgressFilledTrack } from "@uvse/nativekit/ui/progress";
import { Skeleton, SkeletonText } from "@uvse/nativekit/ui/skeleton";
import { Divider } from "@uvse/nativekit/ui/divider";
import { Spinner } from "@uvse/nativekit/ui/spinner";

/** Public-package consumer gallery. It intentionally imports primitives from
 * @uvse/nativekit rather than a showcase-only duplicate component directory. */
export function GluestackGallery() {
  const { width } = useWindowDimensions();
  const { notify } = useToast();
  const [name, setName] = useState("");
  const [notifyByEmail, setNotifyByEmail] = useState(true);
  const [confirmed, setConfirmed] = useState(false);
  const [stage, setStage] = useState(38);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const columns = width >= 1120;
  const preview = (what: string) => notify({
    title: "Interactive component preview", tone: "info",
    message: what + ". No backend request was made.",
  });
  return <VStack className="gap-5">
    <Card className="bg-card border-border rounded-2xl p-5 gap-3">
      <Badge variant="secondary" className="self-start rounded-full">
        <BadgeText className="text-primary font-semibold">UVSE DESIGN SYSTEM</BadgeText>
      </Badge>
      <Text className="text-foreground text-2xl font-bold">Gluestack component foundation</Text>
      <Text className="text-muted-foreground text-sm leading-5">
        Accessible UI primitives in real membership, finance and community-management
        examples. This gallery consumes the distributable NativeKit package.
      </Text>
      <HStack className="gap-2 flex-wrap">
        <Badge variant="outline"><BadgeText>NativeWind v5</BadgeText></Badge>
        <Badge variant="outline"><BadgeText>Tailwind CSS v4</BadgeText></Badge>
        <Badge variant="outline"><BadgeText>Gluestack UI v5</BadgeText></Badge>
      </HStack>
    </Card>
    <Card className="bg-card border-border rounded-2xl p-5 gap-4">
      <VStack className="gap-1">
        <Text className="text-foreground font-bold text-lg">Active and inactive icon designs</Text>
        <Text className="text-muted-foreground text-xs">
          Navigation tabs and buttons can swap the glyph itself, not only the color.
          The active state stays controlled by the selected route or button value.
        </Text>
      </VStack>
      <HStack className="items-center flex-wrap gap-4">
        <VStack className="items-center gap-1">
          <StateIcon icon={Bookmark} activeIcon={BookmarkCheck} active={false} size={26} />
          <Text className="text-muted-foreground text-xs">Normal</Text>
        </VStack>
        <VStack className="items-center gap-1">
          <StateIcon icon={Bookmark} activeIcon={BookmarkCheck} active size={26} />
          <Text className="text-muted-foreground text-xs">Active</Text>
        </VStack>
        <Box className="flex-1" style={{ minWidth: 150 }}>
          <HStack className="items-center gap-3">
            <StateIconButton icon={Bookmark} activeIcon={BookmarkCheck}
              active={saved} onPress={() => setSaved(v => !v)}
              accessibilityLabel="Save example" activeAccessibilityLabel="Unsave example" />
            <Text className="text-foreground text-sm">
              {saved ? "Saved — tap to undo" : "Tap to save this example"}
            </Text>
          </HStack>
        </Box>
      </HStack>
    </Card>
    <Box className="flex-row flex-wrap gap-4 items-start">
      <Box style={{ width: columns ? "49%" : "100%" }}>
        <Card className="bg-card border-border rounded-2xl p-5 gap-4">
          <VStack className="gap-1">
            <Text className="text-foreground font-bold text-lg">Membership invitation</Text>
            <Text className="text-muted-foreground text-xs">
              Input, switch, checkbox and composable button
            </Text>
          </VStack>
          <VStack className="gap-2">
            <Text className="font-semibold text-foreground text-sm">Member name</Text>
            <Input isInvalid={confirmed && name.trim().length < 2} className="rounded-xl min-h-12">
              <InputField value={name} onChangeText={setName}
                placeholder="Enter member name" accessibilityLabel="Sample member name" />
            </Input>
            {confirmed && name.trim().length < 2 ?
              <Text className="text-destructive text-xs">Enter at least two characters.</Text> : null}
          </VStack>
          <HStack className="justify-between items-center gap-3 py-2">
            <VStack className="flex-1 gap-1">
              <Text className="text-foreground text-sm font-semibold">Email notification</Text>
              <Text className="text-muted-foreground text-xs">Preview preference only</Text>
            </VStack>
            <Switch value={notifyByEmail} onValueChange={setNotifyByEmail}
              accessibilityLabel="Email notification preference" />
          </HStack>
          <Checkbox value="consent" isChecked={confirmed} onChange={setConfirmed}
            accessibilityLabel="Confirm sample membership invitation">
            <CheckboxIndicator />
            <CheckboxLabel className="text-foreground text-xs">
              I reviewed this sample invitation
            </CheckboxLabel>
          </Checkbox>
          <Button className="rounded-xl min-h-12 bg-primary"
            onPress={() => { setConfirmed(true); preview("Invitation draft validated locally"); }}>
            <ButtonText className="text-primary-foreground font-bold">Preview invitation</ButtonText>
          </Button>
        </Card>
      </Box>
      <Box style={{ width: columns ? "49%" : "100%" }}>
        <Card className="bg-card border-border rounded-2xl p-5 gap-4">
          <VStack className="gap-1">
            <Text className="text-foreground font-bold text-lg">Approval journey</Text>
            <Text className="text-muted-foreground text-xs">
              Status, progress, feedback and skeleton states
            </Text>
          </VStack>
          <HStack className="items-center gap-3 p-3 rounded-xl bg-secondary">
            <Box className="bg-card rounded-xl p-3">
              <Wallet color="#24649A" size={21} />
            </Box>
            <VStack className="flex-1 gap-1">
              <Text className="text-foreground font-semibold">Withdrawal review</Text>
              <Text className="text-muted-foreground text-xs">
                KES 8,500 · Kasarani Savings Circle
              </Text>
            </VStack>
            <Badge variant="secondary">
              <BadgeText className="text-primary">Pending</BadgeText>
            </Badge>
          </HStack>
          <Divider className="bg-border" />
          <HStack className="items-center justify-between">
            <Text className="text-foreground font-semibold text-sm">Review progress</Text>
            <Text className="text-primary text-xs font-bold">{stage}%</Text>
          </HStack>
          <Progress value={stage} className="w-full h-2 rounded-full">
            <ProgressFilledTrack className="h-2 rounded-full bg-primary" />
          </Progress>
          <HStack className="flex-wrap gap-2">
            <Button variant="secondary" className="rounded-xl min-h-11"
              onPress={() => setStage(n => Math.max(0, n - 10))}>
              <ButtonText>Previous step</ButtonText>
            </Button>
            <Button className="rounded-xl min-h-11"
              onPress={() => { setStage(n => Math.min(100, n + 15)); preview("Review step updated"); }}>
              <ButtonText>Next step</ButtonText>
            </Button>
          </HStack>
          <HStack className="items-center gap-2">
            <ShieldCheck color="#108568" size={16} />
            <Text className="text-muted-foreground text-xs">
              The backend must authorize real financial transactions.
            </Text>
          </HStack>
        </Card>
      </Box>
    </Box>
    <Card className="bg-card border-border rounded-2xl p-5 gap-4">
      <HStack className="justify-between items-center gap-3">
        <VStack className="gap-1 flex-1">
          <Text className="text-foreground text-lg font-bold">Loading and feedback</Text>
          <Text className="text-muted-foreground text-xs">
            Users can inspect loading, populated, and empty-style skeletons
          </Text>
        </VStack>
        <Button variant="outline" className="rounded-xl min-h-11"
          onPress={() => setLoading(v => !v)}>
          <ButtonText>{loading ? "Show content" : "Show loading"}</ButtonText>
        </Button>
      </HStack>
      {loading ?
        <VStack className="gap-3">
          <Skeleton className="h-16 w-full rounded-xl" />
          <SkeletonText _lines={3} className="h-3 w-full" />
          <HStack className="items-center gap-3"><Spinner /><Text>Loading sample members...</Text></HStack>
        </VStack> :
        <HStack className="gap-3 items-center p-3 rounded-xl bg-secondary">
          <Box className="rounded-xl p-3 bg-card"><UsersRound size={22} color="#24649A" /></Box>
          <VStack className="flex-1 gap-1">
            <Text className="font-bold text-foreground">325 active members</Text>
            <Text className="text-xs text-muted-foreground">Across four sample groups</Text>
          </VStack>
          <CheckCircle2 size={19} color="#108568" />
        </HStack>}
    </Card>
  </VStack>;
}
