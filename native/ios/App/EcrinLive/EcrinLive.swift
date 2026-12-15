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

/// "18h 24m left" / "Encore 18 h 24 min", counting down on its own (the system timer), or the ready line.
struct TimerLine: View {
    let a: SafeWithdrawalAttributes; let s: SafeWithdrawalAttributes.ContentState; let scheme: ColorScheme; var size: CGFloat = 17
    var body: some View {
        if ready(s) {
            Text(fr(a) ? "Prêt · Libérer dans Ecrin" : "Ready · Release in Ecrin").font(.system(size: size, weight: .semibold)).foregroundStyle(C.ready(scheme))
        } else {
            HStack(spacing: 4) {
                if s.count > 1 { Text(fr(a) ? "\(s.count) retraits · prochain dans" : "\(s.count) withdrawals · next in") }
                else if fr(a) { Text("Encore") }
                Text(timerInterval: Date()...s.readyAt, countsDown: true, showsHours: true).monospacedDigit().multilineTextAlignment(.leading).frame(maxWidth: 110, alignment: .leading)
                if s.count <= 1 && !fr(a) { Text("left") }
            }.font(.system(size: s.count > 1 ? 15 : size, weight: .semibold)).foregroundStyle(C.wait(scheme)).lineLimit(1).minimumScaleFactor(0.85)
        }
    }
}
/// The elapsed share of the delay, filling as time passes (the system's own date-driven progress).
struct Track: View {
    let s: SafeWithdrawalAttributes.ContentState; let scheme: ColorScheme; var island = false
    var body: some View {
        ProgressView(timerInterval: s.start...max(s.start.addingTimeInterval(1), s.readyAt), countsDown: false) { EmptyView() } currentValueLabel: { EmptyView() }
            .progressViewStyle(.linear).tint(ready(s) ? C.ready(scheme) : C.wait(scheme)).background(island ? C.islandTrack : C.track(scheme)).frame(height: 4).clipShape(Capsule())
    }
}
struct CancelButton: View {
    let a: SafeWithdrawalAttributes; let s: SafeWithdrawalAttributes.ContentState
    var body: some View {
        Link(destination: URL(string: s.link) ?? URL(string: "ecrin://safe")!) {
            Text(fr(a) ? "Annuler" : "Cancel").font(.system(size: 16, weight: .semibold)).foregroundStyle(.white)
                .frame(width: 99, height: 46).background(LinearGradient(colors: [C.blue1, C.blue2], startPoint: .topLeading, endPoint: .bottomTrailing)).clipShape(Capsule())
        }.accessibilityLabel(fr(a) ? "Vérifier l'annulation de \(s.amount) sur \(s.network)" : "Review cancellation of \(s.amount) on \(s.network)")
    }
}
struct Details: View {
    let a: SafeWithdrawalAttributes; let s: SafeWithdrawalAttributes.ContentState; let ink: Color; let mut: Color; var amountSize: CGFloat = 21
    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                Text(s.amount).font(.system(size: amountSize, weight: .semibold)).monospacedDigit().foregroundStyle(ink).lineLimit(1).minimumScaleFactor(0.8)
                Text(s.network).font(.system(size: 13, weight: .medium)).foregroundStyle(mut).lineLimit(1)
            }
            HStack(spacing: 4) {
                Text(fr(a) ? "Vers" : "To").foregroundStyle(mut)
                if s.destIsName { Text(s.dest).fontWeight(.semibold).foregroundStyle(ink) } else { Text(s.dest).font(.system(size: 14, design: .monospaced)).foregroundStyle(ink) }
            }.font(.system(size: 14)).lineLimit(1)
        }
    }
}
/// The Lock Screen banner.
struct LockView: View {
    let a: SafeWithdrawalAttributes; let s: SafeWithdrawalAttributes.ContentState
    @Environment(\.colorScheme) var scheme
    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 8) {
                EcrinMark(height: 19, color: C.brand(scheme)); Text("Ecrin").font(.system(size: 16, weight: .semibold)).foregroundStyle(C.brand(scheme))
                Spacer()
                Text(a.beta ? (fr(a) ? "Bêta publique · Code non audité" : "Public beta · Code not audited") : (fr(a) ? "Code non audité" : "Code not audited")).font(.system(size: 13)).foregroundStyle(C.mut(scheme)).lineLimit(1)
            }
            HStack(alignment: .center, spacing: 12) { Details(a: a, s: s, ink: C.ink(scheme), mut: C.mut(scheme)); Spacer(minLength: 8); CancelButton(a: a, s: s) }
            TimerLine(a: a, s: s, scheme: scheme)
            Track(s: s, scheme: scheme)
        }.padding(.horizontal, 18).padding(.vertical, 14)
    }
}

struct EcrinLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: SafeWithdrawalAttributes.self) { ctx in
            LockView(a: ctx.attributes, s: ctx.state).activityBackgroundTint(nil).widgetURL(URL(string: "ecrin://safe"))
        } dynamicIsland: { ctx in
            let a = ctx.attributes, s = ctx.state
            return DynamicIsland {
                DynamicIslandExpandedRegion(.leading) { HStack(spacing: 6) { EcrinMark(height: 19, color: C.brand(.dark)); Text("Ecrin").font(.system(size: 16, weight: .semibold)).foregroundStyle(C.brand(.dark)) }.padding(.leading, 6) }
                DynamicIslandExpandedRegion(.bottom) {
                    VStack(alignment: .leading, spacing: 8) {
                        HStack(alignment: .center, spacing: 12) { Details(a: a, s: s, ink: .white, mut: C.mut(.dark), amountSize: 20); Spacer(minLength: 8); CancelButton(a: a, s: s) }
                        TimerLine(a: a, s: s, scheme: .dark); Track(s: s, scheme: .dark, island: true)
                    }.padding(.horizontal, 6)
                }
            } compactLeading: {
                EcrinMark(height: 21, color: C.brand(.dark))
            } compactTrailing: {
                if ready(s) { Text(fr(a) ? "Prêt" : "Ready").font(.system(size: 13, weight: .semibold)).foregroundStyle(C.ready(.dark)) }
                else { Text(timerInterval: Date()...s.readyAt, countsDown: true, showsHours: true).monospacedDigit().font(.system(size: 13, weight: .semibold)).foregroundStyle(C.wait(.dark)).frame(maxWidth: 52) }
            } minimal: {
                EcrinMark(height: 20, color: C.brand(.dark))
            }.widgetURL(URL(string: "ecrin://safe"))
        }
    }
}

@main
struct EcrinLiveBundle: WidgetBundle { var body: some Widget { EcrinLiveActivity() } }
