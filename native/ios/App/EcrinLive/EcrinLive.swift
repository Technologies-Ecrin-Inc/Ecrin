// Ecrin's Live Activity: a withdrawal waiting in the Safe, on the Lock Screen and in the Dynamic Island, with a
// countdown and a Cancel that opens Ecrin's own cancel step (nothing is signed or cancelled from here).
// Design: Astra's build sheet (design/live-activity on the design fork). Colours, sizes and copy follow it.
import ActivityKit
import SwiftUI
import WidgetKit

// The same type is declared in the app (SceneDelegate.swift): ActivityKit matches them by name and fields.
struct SafeWithdrawalAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        var amount: String        // "850 USDC", exactly as the wallet shows it
        var network: String       // "Ethereum"
        var dest: String          // "0x7A92…8F21" or a contact's name
        var destIsName: Bool
        var start: Date           // when the withdrawal was asked for
        var readyAt: Date         // when it can be released
        var count: Int            // withdrawals waiting (the banner shows the earliest)
        var link: String          // ecrin://cancel?... for the one shown
        var nextAmount: String? = nil  // the next withdrawal waiting, when there are two or more
        var nextReadyAt: Date? = nil
    }
    var lang: String              // "en" or "fr"
    var beta: Bool                // "Public beta" only outside the App Store build
}

private enum C {
    static let blue1 = Color(red: 0x34 / 255, green: 0x56 / 255, blue: 1), blue2 = Color(red: 0x1E / 255, green: 0x3B / 255, blue: 1)
    static func surface(_ s: ColorScheme) -> Color { s == .dark ? Color(red: 0x0A / 255, green: 0x15 / 255, blue: 0x45 / 255) : Color(red: 0xF2 / 255, green: 0xF1 / 255, blue: 0xED / 255) }
    static func ink(_ s: ColorScheme) -> Color { s == .dark ? .white : Color(red: 0x0A / 255, green: 0x15 / 255, blue: 0x45 / 255) }
    static func mut(_ s: ColorScheme) -> Color { s == .dark ? Color(red: 0xC3 / 255, green: 0xCD / 255, blue: 0xF2 / 255) : Color(red: 0x48 / 255, green: 0x55 / 255, blue: 0x78 / 255) }
    static func brand(_ s: ColorScheme) -> Color { s == .dark ? Color(red: 0xA7 / 255, green: 0xDC / 255, blue: 1) : Color(red: 0x24 / 255, green: 0x55 / 255, blue: 0x99 / 255) }
    static func wait(_ s: ColorScheme) -> Color { s == .dark ? Color(red: 1, green: 0xCF / 255, blue: 0x85 / 255) : Color(red: 0x89 / 255, green: 0x46 / 255, blue: 0x09 / 255) }
    static func ready(_ s: ColorScheme) -> Color { s == .dark ? Color(red: 0x76 / 255, green: 0xE6 / 255, blue: 0xC0 / 255) : Color(red: 0x09 / 255, green: 0x62 / 255, blue: 0x46 / 255) }
    static func track(_ s: ColorScheme) -> Color { s == .dark ? Color(red: 0x30 / 255, green: 0x40 / 255, blue: 0x77 / 255) : Color(red: 0xD2 / 255, green: 0xD7 / 255, blue: 0xE6 / 255) }
    static let ecrin1 = Color(red: 0x2F / 255, green: 0x5B / 255, blue: 1), ecrin2 = Color(red: 0x1A / 255, green: 0x3A / 255, blue: 0xD6 / 255)
    static let islandBlue = Color(red: 0x5B / 255, green: 0x84 / 255, blue: 1) // Ecrin blue, bright enough on the island's black
    static let islandTrack = Color(red: 0x28 / 255, green: 0x2C / 255, blue: 0x36 / 255)
}

/// The Ecrin mark: an outlined diamond with a smaller filled one inside.
struct EcrinMark: View {
    var height: CGFloat = 19; var color: Color
    var body: some View {
        ZStack {
            Diamond().stroke(color, lineWidth: max(1.2, height / 12))
            Diamond().fill(color).frame(width: height * 0.36, height: height * 0.42)
        }.frame(width: height * 0.847, height: height)
    }
}
struct Diamond: Shape { func path(in r: CGRect) -> Path { var p = Path(); p.move(to: CGPoint(x: r.midX, y: r.minY)); p.addLine(to: CGPoint(x: r.maxX, y: r.midY)); p.addLine(to: CGPoint(x: r.midX, y: r.maxY)); p.addLine(to: CGPoint(x: r.minX, y: r.midY)); p.closeSubpath(); return p } }

private func fr(_ a: SafeWithdrawalAttributes) -> Bool { a.lang == "fr" }
private func ready(_ s: SafeWithdrawalAttributes.ContentState) -> Bool { s.readyAt <= Date() }

/// Small spaced capitals: the only label style (ECRIN, WITHDRAWAL · ETHEREUM, LEAVES IN, CODE NOT AUDITED).
struct Caps: View {
    let text: String; var color: Color; var size: CGFloat = 10.5
    var body: some View { Text(text.uppercased()).font(.system(size: size, weight: .medium)).tracking(size * 0.17).foregroundStyle(color).lineLimit(1) }
}
/// The countdown in tabular figures, counting down by itself; "Ready" in green once it can be released.
struct Clock: View {
    let a: SafeWithdrawalAttributes; let s: SafeWithdrawalAttributes.ContentState; let scheme: ColorScheme; var size: CGFloat = 13
    var body: some View {
        if ready(s) { Text(fr(a) ? "Prêt" : "Ready").font(.system(size: size, weight: .medium)).foregroundStyle(C.ready(scheme)) }
        else { Text(timerInterval: Date()...s.readyAt, countsDown: true, showsHours: true).font(.system(size: size, weight: .medium)).monospacedDigit().tracking(0.5).foregroundStyle(C.wait(scheme)).multilineTextAlignment(.trailing).frame(maxWidth: 90, alignment: .trailing) }
    }
}
/// Elapsed delay as a hairline that fills towards amber (green when ready), driven by the system clock.
struct Track: View {
    let s: SafeWithdrawalAttributes.ContentState; let scheme: ColorScheme; var island = false
    var body: some View {
        ProgressView(timerInterval: s.start...max(s.start.addingTimeInterval(1), s.readyAt), countsDown: false) { EmptyView() } currentValueLabel: { EmptyView() }
            .progressViewStyle(.linear).tint(ready(s) ? C.ready(scheme) : C.wait(scheme)).scaleEffect(x: 1, y: 0.5, anchor: .center)
            .background((island ? Color.white.opacity(0.12) : C.ink(scheme).opacity(0.1)).frame(height: 1)).frame(height: 2)
    }
}
/// Cancel: a fine outline, never a filled pill. It opens Ecrin's own cancel step.
struct CancelButton: View {
    let a: SafeWithdrawalAttributes; let s: SafeWithdrawalAttributes.ContentState; let ink: Color; var h: CGFloat = 36
    var body: some View {
        Link(destination: URL(string: s.link) ?? URL(string: "ecrin://safe")!) {
            Text(fr(a) ? "Annuler" : "Cancel").font(.system(size: 14, weight: .medium)).foregroundStyle(ink)
                .padding(.horizontal, 18).frame(height: h).overlay(Capsule().stroke(ink.opacity(0.55), lineWidth: 1))
        }.accessibilityLabel(fr(a) ? "Vérifier l'annulation de \(s.amount) sur \(s.network)" : "Review cancellation of \(s.amount) on \(s.network)")
    }
}
struct Details: View {
    let a: SafeWithdrawalAttributes; let s: SafeWithdrawalAttributes.ContentState; let ink: Color; let mut: Color; var amountSize: CGFloat = 24; var showNetwork = false
    var body: some View {
        VStack(alignment: .leading, spacing: 5) {
            Text(s.amount).font(.system(size: amountSize, weight: .regular)).monospacedDigit().tracking(-0.3).foregroundStyle(ink).lineLimit(1).minimumScaleFactor(0.8)
            HStack(spacing: 4) {
                Text(showNetwork ? "\(s.network) · \(fr(a) ? "vers" : "to")" : (fr(a) ? "Vers" : "To")).foregroundStyle(mut)
                if s.destIsName { Text(s.dest).fontWeight(.medium).foregroundStyle(ink) } else { Text(s.dest).font(.system(size: 12, design: .monospaced)).foregroundStyle(ink) }
            }.font(.system(size: 12.5)).lineLimit(1)
        }
    }
}
private struct Mark: View { let color: Color; var body: some View { EcrinMark(height: 13, color: color) } }
/// The Lock Screen banner.
struct LockView: View {
    let a: SafeWithdrawalAttributes; let s: SafeWithdrawalAttributes.ContentState
    // Always on Ecrin blue, light or dark mode: white type, amber countdown.
    let scheme: ColorScheme = .dark
    var body: some View {
        let ink = Color.white, mut = Color.white.opacity(0.72)
        VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: 8) { Mark(color: ink); Caps(text: "Ecrin", color: ink, size: 11); Spacer() }
            Caps(text: s.count > 1 ? (fr(a) ? "\(s.count) retraits · \(s.network)" : "\(s.count) withdrawals · \(s.network)") : (fr(a) ? "Retrait · \(s.network)" : "Withdrawal · \(s.network)"), color: mut).padding(.top, 12)
            HStack(alignment: .bottom, spacing: 12) { Details(a: a, s: s, ink: ink, mut: mut); Spacer(minLength: 8); CancelButton(a: a, s: s, ink: ink) }.padding(.top, 6)
            Track(s: s, scheme: scheme).padding(.top, 14)
            HStack { Caps(text: ready(s) ? (fr(a) ? "Prêt · libérer dans Ecrin" : "Ready · release in Ecrin") : (fr(a) ? "Part dans" : "Leaves in"), color: ready(s) ? C.ready(scheme) : mut); Spacer(); if !ready(s) { Clock(a: a, s: s, scheme: scheme) } }.padding(.top, 10)
            // Two or more waiting: the next one too, with its own countdown (tap opens the Safe with all of them).
            if let na = s.nextAmount, let nr = s.nextReadyAt {
                HStack(spacing: 8) {
                    Caps(text: fr(a) ? "Ensuite" : "Then", color: mut); Text(na).font(.system(size: 13, weight: .semibold)).foregroundStyle(ink).lineLimit(1); Spacer()
                    if nr > Date() { Text(timerInterval: Date()...nr, countsDown: true, showsHours: true).font(.system(size: 12, weight: .medium)).monospacedDigit().foregroundStyle(mut) }
                    else { Caps(text: fr(a) ? "Prêt" : "Ready", color: C.ready(scheme)) }
                }.padding(.top, 10)
            }
        }.padding(.horizontal, 18).padding(.vertical, 16)
        .background(LinearGradient(colors: [C.ecrin1, C.ecrin2], startPoint: .topLeading, endPoint: .bottomTrailing))
    }
}

struct EcrinLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: SafeWithdrawalAttributes.self) { ctx in
            LockView(a: ctx.attributes, s: ctx.state).activityBackgroundTint(C.ecrin2).activitySystemActionForegroundColor(.white).widgetURL(URL(string: "ecrin://safe"))
        } dynamicIsland: { ctx in
            let a = ctx.attributes, s = ctx.state
            return DynamicIsland {
                DynamicIslandExpandedRegion(.leading) { HStack(spacing: 7) { Mark(color: C.islandBlue); Caps(text: "Ecrin", color: .white, size: 11) }.padding(.leading, 8).padding(.top, 4) }
                DynamicIslandExpandedRegion(.trailing) { Clock(a: a, s: s, scheme: .dark).padding(.trailing, 8).padding(.top, 4) }
                DynamicIslandExpandedRegion(.bottom) {
                    VStack(alignment: .leading, spacing: 12) {
                        HStack(alignment: .bottom, spacing: 12) { Details(a: a, s: s, ink: .white, mut: C.mut(.dark), amountSize: 22, showNetwork: true); Spacer(minLength: 8); CancelButton(a: a, s: s, ink: .white, h: 34) }
                        Track(s: s, scheme: .dark, island: true)
                    }.padding(.horizontal, 8).padding(.bottom, 6)
                }
            } compactLeading: {
                Mark(color: C.islandBlue).padding(.leading, 2)
            } compactTrailing: {
                Clock(a: a, s: s, scheme: .dark, size: 13).frame(maxWidth: 56)
            } minimal: {
                Mark(color: C.islandBlue)
            }.widgetURL(URL(string: "ecrin://safe"))
        }
    }
}

@main
struct EcrinLiveBundle: WidgetBundle { var body: some Widget { EcrinLiveActivity() } }
