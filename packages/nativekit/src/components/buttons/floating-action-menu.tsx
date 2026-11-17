import React, { useState } from "react";
import { Modal, Pressable, View } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText, Surface } from "../layouts/surface";
import { Button, IconButton } from "./button";
import {
  activateFloatingAction,
  type FloatingActionMenuAction,
} from "./floating-action-menu-model";

export type { FloatingActionMenuAction } from "./floating-action-menu-model";

export function FloatingActionMenu({
  accessibilityLabel,
  actions,
  disabled = false,
  icon,
  title,
}: {
  accessibilityLabel: string;
  actions: readonly FloatingActionMenuAction[];
  disabled?: boolean;
  icon?: React.ReactNode;
  title: string;
}) {
  const theme = useNativeKitTheme();
  const [visible, setVisible] = useState(false);
  const unavailable = disabled || actions.length === 0;
  const closeMenu = () => setVisible(false);

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint="Opens the quick actions menu"
        accessibilityState={{ disabled: unavailable, expanded: visible }}
        disabled={unavailable}
        hitSlop={8}
        onPress={() => setVisible(true)}
        style={{
          minWidth: 56,
          minHeight: 56,
          borderRadius: theme.radius.full,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: theme.colors.primary,
          borderWidth: 1,
          borderColor: theme.colors.borderStrong,
        }}
      >
        {icon ?? (
          <NKText variant="title" style={{ color: theme.colors.onPrimary }}>
            +
          </NKText>
        )}
      </Pressable>
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={closeMenu}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
            backgroundColor: theme.colors.overlay,
          }}
        >
          <Pressable
            accessibilityLabel={`Dismiss ${title} menu`}
            onPress={closeMenu}
            style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0 }}
          />
          <Surface
            level="floating"
            radius="xl"
            accessibilityViewIsModal
            style={{
              gap: theme.spacing.md,
              maxHeight: "85%",
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0,
              paddingBottom: theme.spacing.xl,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: theme.spacing.md,
              }}
            >
              <NKText accessibilityRole="header" variant="heading">
                {title}
              </NKText>
              <IconButton
                accessibilityLabel={`Close ${title}`}
                icon={
                  <NKText variant="heading" tone="muted">
                    ×
                  </NKText>
                }
                variant="ghost"
                onPress={closeMenu}
              />
            </View>
            {actions.map((action) => (
              <Pressable
                key={action.id}
                accessibilityRole="button"
                accessibilityLabel={action.label}
                accessibilityHint={action.description}
                accessibilityState={{ disabled: action.disabled }}
                disabled={action.disabled}
                onPress={() => activateFloatingAction(action, closeMenu)}
                style={({ pressed }) => ({
                  minHeight: 52,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: theme.spacing.md,
                  paddingHorizontal: theme.spacing.md,
                  paddingVertical: theme.spacing.sm,
                  borderRadius: theme.radius.md,
                  borderWidth: 1,
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.surface,
                  opacity: action.disabled ? 0.5 : pressed ? 0.82 : 1,
                })}
              >
                {action.icon ? <View>{action.icon}</View> : null}
                <View style={{ flex: 1, gap: theme.spacing.xs }}>
                  <NKText variant="label">{action.label}</NKText>
                  {action.description ? (
                    <NKText variant="caption" tone="muted">
                      {action.description}
                    </NKText>
                  ) : null}
                </View>
              </Pressable>
            ))}
            <Button variant="outline" fullWidth onPress={closeMenu}>
              Close
            </Button>
          </Surface>
        </View>
      </Modal>
    </>
  );
}
