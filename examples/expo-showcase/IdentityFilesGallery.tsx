import React, { useMemo, useState } from "react";
import { View } from "react-native";
import {
  AppIdentity, BrandHeader, BrandProvider, CodeVerificationCard,
  ConsentGroup, ConsentReviewCard, DeepLink, ExternalLink, Link,
  NKText, PrivacyPolicyAcceptance, RecoveryCodeBackup,
  RecoveryCodeInput, Section, SectionActions, SectionDivider,
  SectionHeader, TermsAcceptance, useToast,
} from "@uvse/nativekit";
import {
  BulkUploadManager, DocumentUploader, DownloadButton, DownloadProgress,
  FileAttachmentCard, ImageUploader, useUploadQueue, type FileDescriptor,
} from "@uvse/nativekit-files";

const identity = { name: "Example Enterprise", shortName: "EE", tagline: "Built with NativeKit" };
const policies = [
  { id: "privacy", title: "Accept privacy policy", version: "v1", required: true,
    url: "https://example.com/privacy" },
  { id: "updates", title: "Product updates", version: "v1", required: false },
];
const sampleCodes = ["EXAMPLE-ALPHA-01", "EXAMPLE-BETA-02", "EXAMPLE-GAMMA-03"];
export function IdentityFilesGallery() {
  const [revealed, setRevealed] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [recovery, setRecovery] = useState("");
  const [verification, setVerification] = useState("");
  const [consents, setConsents] = useState<Record<string, boolean>>({});
  const [showErrors, setShowErrors] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const { notify } = useToast();
  const queue = useUploadQueue({ limits: { maxCount: 10, maxSizeBytes: 2_000_000 },
    transport: async (_file, { signal, onProgress }) => {
      if (signal.aborted) throw new Error("Cancelled");
      onProgress(1);
      // Demo: acceptance for processing, NOT confirmed server completion.
      return { state: "processing" as const, remoteId: "illustrative-request" };
    } });
  const pick = () => {
    const file: FileDescriptor = { id: "sample-" + Date.now(), name: "sample-document.pdf",
      sizeBytes: 14_500, mimeType: "application/pdf", kind: "document" };
    const rejected = queue.add([file]);
    if (rejected.length) setUploadError(rejected.map((e) => e.message).join("; "));
    else setUploadError(null);
  };
  return <View style={{ gap: 22 }}>
    <Section>
      <SectionHeader title="Identity and typography" description="Reusable brand slots and section layout" />
      <BrandProvider identity={identity}>
        <BrandHeader />
        <AppIdentity />
      </BrandProvider>
      <NKText variant="display">Display</NKText>
      <NKText variant="heading">Heading</NKText>
      <NKText variant="subtitle">Subtitle</NKText>
      <NKText variant="body">Body copy with comfortable line height</NKText>
      <NKText variant="mono">Monospace 001122</NKText>
      <NKText variant="numeric">Ksh 12,345.67</NKText>
      <SectionDivider label="Links and navigation" />
      <SectionActions>
        <Link label="Sample internal action" onPress={() => notify({ message: "Navigation is app-owned" })} />
        <DeepLink label="Sample deep link" destination="/demo"
          onNavigate={() => notify({ message: "Router adapter is provided by the app" })} />
      </SectionActions>
      <ExternalLink label="Open example.com" url="https://example.com"
        onError={(e) => notify({ tone: "danger", message: e.message })} />
    </Section>
    <Section>
      <SectionHeader title="Account recovery" description="Host-authorized reveal, no stored secrets" />
      <RecoveryCodeInput value={recovery} onChangeText={setRecovery} />
      <CodeVerificationCard title="Verification example" value={verification} onChange={setVerification}
        onVerify={() => { notify({ tone: "info", message: "Demo only; no verification API" }); }} />
      <RecoveryCodeBackup codes={sampleCodes} revealed={revealed}
        onRevealRequest={() => setRevealed(true)} onHide={() => setRevealed(false)}
        acknowledged={acknowledged} onAcknowledgedChange={setAcknowledged} />
    </Section>
    <Section>
      <SectionHeader title="Policies and consent" description="Required/optional, versioned and controlled" />
      <ConsentGroup choices={policies} selection={consents} onSelectionChange={setConsents}
        showErrors={showErrors}
        onViewPolicy={() => notify({ message: "Open policy with your app's secure browser adapter" })} />
      <ConsentReviewCard choices={policies} selection={consents} />
      <Link label="Validate required consent" onPress={() => setShowErrors(true)} />
    </Section>
    <Section>
      <SectionHeader title="Files and bulk uploads"
        description="Pick, upload and download actions are consumer-supplied" />
      <DocumentUploader files={queue.items} onPick={pick} onRemove={queue.remove}
        error={uploadError ?? undefined} />
      <ImageUploader image={null} onPick={() => { notify({
        message: "Image selection requires an app picker adapter", tone: "info",
      }); }} />
      <BulkUploadManager items={queue.items} onPick={pick}
        onStart={queue.start} onRetry={queue.retry} onCancel={queue.cancel}
        onRemove={queue.remove} busy={queue.busy} />
      <DownloadButton label="Demo download action" onDownload={async () => {
        notify({ tone: "info", message: "No actual file is downloaded in the showcase" });
      }} />
      <DownloadProgress name="Example-report.pdf" progress={0.4} state="downloading" />
      {queue.items[0] ? <FileAttachmentCard file={queue.items[0]}
        onOpen={() => notify({ message: "Open action supplied by host" })} /> : null}
    </Section>
  </View>;
}
