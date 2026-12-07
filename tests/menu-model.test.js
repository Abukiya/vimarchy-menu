const assert = require("node:assert/strict")
const test = require("node:test")
const MenuModel = require("../MenuModel.js")

test("partial overrides retain stock Apps metadata and clear its action", () => {
  const defaults = MenuModel.parseMenuJsonc(JSON.stringify({
    apps: {
      icon: "󰀻",
      label: "Apps",
      aliases: ["app", "applications"],
      provider: "apps",
      action: "omarchy-shell omarchy.dock apps"
    }
  }))
  const overrides = MenuModel.parseMenuJsonc(JSON.stringify({
    apps: { action: "" }
  }))
  const apps = MenuModel.mergeMenuSources(defaults, overrides).items.apps

  assert.equal(apps.kind, "menu")
  assert.equal(apps.icon, "󰀻")
  assert.equal(apps.label, "Apps")
  assert.deepEqual(apps.aliases, ["app", "applications"])
  assert.equal(apps.provider, "apps")
  assert.equal(apps.action, "")
})

test("partial overrides retain link metadata and explicit empty fields clear", () => {
  const defaults = MenuModel.parseMenuJsonc(JSON.stringify({
    settings: {
      icon: "settings-glyph",
      label: "Settings",
      target: "system",
      aliases: ["preferences"]
    }
  }))
  const overrides = MenuModel.parseMenuJsonc(JSON.stringify({
    settings: { label: "System settings", aliases: [] }
  }))
  const settings = MenuModel.mergeMenuSources(defaults, overrides).items.settings

  assert.equal(settings.kind, "link")
  assert.equal(settings.icon, "settings-glyph")
  assert.equal(settings.label, "System settings")
  assert.equal(settings.target, "system")
  assert.deepEqual(settings.aliases, [])
})

test("keybinding records preserve dispatcher arguments and searchable labels", () => {
  const parsed = MenuModel.parseKeybindingsRecords(
    "SUPER + I → Show keybindings\t__lua\tfoo\tbar\nSUPER + J → Focus down\t\t"
  )

  assert.deepEqual(parsed.options, [
    "SUPER + I → Show keybindings",
    "SUPER + J → Focus down"
  ])
  assert.deepEqual(parsed.entries, [
    { label: "SUPER + I → Show keybindings", dispatcher: "__lua", arg: "foo\tbar" },
    { label: "SUPER + J → Focus down", dispatcher: "", arg: "" }
  ])
})
