# Adds the Live Activity extension (EcrinLive) to App.xcodeproj at build time, with Apple's project format handled by
# the xcodeproj gem rather than by hand. Safe to run twice: it does nothing if the target is already there.
require 'xcodeproj'
proj_path = File.join(__dir__, 'App', 'App.xcodeproj')
proj = Xcodeproj::Project.open(proj_path)
exit 0 if proj.targets.any? { |t| t.name == 'EcrinLive' }
app = proj.targets.find { |t| t.name == 'App' } or abort 'App target not found'
app_cfg = app.build_configurations.first.build_settings

ext = proj.new_target(:app_extension, 'EcrinLive', :ios, '16.2', nil, :swift)
group = proj.main_group.find_subpath('EcrinLive', true); group.set_source_tree('<group>'); group.set_path('EcrinLive')
src = group.new_reference('EcrinLive.swift'); group.new_reference('Info.plist')
ext.add_file_references([src])
%w[WidgetKit SwiftUI ActivityKit].each { |f| ext.add_system_framework(f) }
ext.build_configurations.each do |c|
  s = c.build_settings
  s['PRODUCT_BUNDLE_IDENTIFIER'] = "#{app_cfg['PRODUCT_BUNDLE_IDENTIFIER'] || 'app.ecrinprotocol.wallet'}.EcrinLive"
  s['INFOPLIST_FILE'] = 'EcrinLive/Info.plist'
  s['PRODUCT_NAME'] = 'EcrinLive'
  s['SWIFT_VERSION'] = '5.0'
  s['IPHONEOS_DEPLOYMENT_TARGET'] = '16.2'
  s['TARGETED_DEVICE_FAMILY'] = '1'
  s['MARKETING_VERSION'] = app_cfg['MARKETING_VERSION']
  s['CURRENT_PROJECT_VERSION'] = app_cfg['CURRENT_PROJECT_VERSION']
  s['CODE_SIGN_STYLE'] = 'Automatic'
  s['SKIP_INSTALL'] = 'YES'
  s['GENERATE_INFOPLIST_FILE'] = 'NO'
  s['LD_RUNPATH_SEARCH_PATHS'] = ['$(inherited)', '@executable_path/Frameworks', '@executable_path/../../Frameworks']
end
# the app carries the extension inside it
embed = app.copy_files_build_phases.find { |p| p.name == 'Embed Foundation Extensions' } || app.new_copy_files_build_phase('Embed Foundation Extensions')
embed.symbol_dst_subfolder_spec = :plug_ins
bf = embed.add_file_reference(ext.product_reference, true); bf.settings = { 'ATTRIBUTES' => ['RemoveHeadersOnCopy'] }
app.add_dependency(ext)
proj.save
puts 'EcrinLive extension added'
