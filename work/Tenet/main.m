#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>
#import <sys/stat.h>
#import <sys/file.h>
#import "Cloud.h"

@interface Tenet : NSObject <NSApplicationDelegate, WKScriptMessageHandler, WKNavigationDelegate, NSWindowDelegate>
@property Grouper *cloud;
@property NSWindow *window;
@property WKWebView *web;
@property NSURL *folder, *file;
@property BOOL ready, quitting;
@property NSString *problem;
@end

@implementation Tenet
- (void)menu:(NSMenu *)bar name:(NSString *)name entries:(NSArray *)entries {
    NSMenu *m=[[NSMenu alloc] initWithTitle:name];
    [bar addItemWithTitle:name action:nil keyEquivalent:@""].submenu=m;
    for(NSArray *a in entries){
        if(!a.count){[m addItem:NSMenuItem.separatorItem]; continue;}
        BOOL custom=[a[1] hasPrefix:@"#"];
        NSMenuItem *i=[m addItemWithTitle:a[0] action:custom?@selector(command:):NSSelectorFromString(a[1]) keyEquivalent:a[2]];
        if(i.action==@selector(performMiniaturize:))i.keyEquivalentModifierMask=NSEventModifierFlagControl|NSEventModifierFlagCommand;
        if(custom){i.target=self;i.representedObject=[a[1] substringFromIndex:1];}
    }
}
- (void)command:(NSMenuItem *)item{
    if(NSApp.keyWindow!=self.window && [@[@"selectAll",@"undo",@"redo"] containsObject:item.representedObject]){
        [NSApp sendAction:NSSelectorFromString([item.representedObject stringByAppendingString:@":"]) to:nil from:item];
        return;
    }
    if(NSApp.currentEvent.type==NSEventTypeKeyDown && NSApp.currentEvent.isARepeat &&
       [@[@"trashShortcut",@"addHeading"] containsObject:item.representedObject])return;
    if(self.ready)[self.web evaluateJavaScript:[NSString stringWithFormat:@"command('%@')",item.representedObject] completionHandler:nil];
}
- (void)applicationDidFinishLaunching:(NSNotification *)note {
    self.cloud=[Grouper new];
    __weak Tenet *weakSelf=self;
    self.cloud.reply=^(NSString *event,id value){[weakSelf send:event value:value];};
    NSMenu *bar=[NSMenu new];
    [self menu:bar name:@"Tenet" entries:@[@[@"About Tenet",@"orderFrontStandardAboutPanel:",@""],@[],@[@"Settings…",@"#settings",@","],@[],@[@"Hide Tenet",@"hide:",@"h"],@[@"Quit Tenet",@"terminate:",@"q"]]];
    [self menu:bar name:@"File" entries:@[@[@"New Lesson",@"#new",@"n"],@[@"New Diary Entry",@"#diaryNew",@""],@[@"New Category…",@"#category",@"N"],@[@"Add Heading",@"#addHeading",@"H"],@[],@[@"Move to Trash",@"#trashShortcut",@"\x7f"],@[],@[@"Export Backup…",@"#export",@"E"],@[@"Restore Backup…",@"#import",@""],@[@"Show Data Folder",@"#folder",@""],@[],@[@"Close",@"performClose:",@"w"]]];
    [self menu:bar name:@"Edit" entries:@[@[@"Undo",@"#undo",@"z"],@[@"Redo",@"#redo",@"Z"],@[],@[@"Cut",@"cut:",@"x"],@[@"Copy",@"copy:",@"c"],@[@"Paste",@"paste:",@"v"],@[@"Select All",@"#selectAll",@"a"],@[],@[@"Search Current View",@"#find",@"f"],@[@"Search Lessons",@"#searchLessons",@"L"],@[@"Search Diary Entries",@"#searchDiary",@"J"],@[],@[@"Toggle Star",@"#star",@"d"]]];
    [self menu:bar name:@"View" entries:@[
        @[@"Home",@"#home",@"0"],@[@"Daily Lessons",@"#daily",@"1"],@[@"Explore New Lessons",@"#explore",@"2"],
        @[@"Mind Map",@"#map",@"m"],@[@"Lessons",@"#all",@"l"],@[@"Starred",@"#stars",@"5"],
        @[@"Diary Today",@"#diary",@"j"],@[@"Go to Diary Date…",@"#diaryDate",@"D"],
        @[],@[@"Refresh Reading Selection",@"#refreshRead",@"r"],@[@"Previous Lesson or Entry",@"#previousLesson",@"["],@[@"Next Lesson or Entry",@"#nextLesson",@"]"],
        @[],@[@"Go to Category…",@"#categories",@"g"],@[@"Move to Category…",@"#pickCategory",@"M"],
        @[@"Commands…",@"#commands",@"k"],@[@"Keyboard Shortcuts",@"#shortcuts",@"/"],
        @[],@[@"Minimize",@"performMiniaturize:",@"m"],@[@"Zoom",@"performZoom:",@""]]];
    NSMenu *cats=[[NSMenu alloc] initWithTitle:@"Categories"];
    [bar addItemWithTitle:@"Categories" action:nil keyEquivalent:@""].submenu=cats;
    for(int i=-1;i<10;i++){
        NSString *name=i<0?@"Previous Category":i==0?@"Next Category":[NSString stringWithFormat:@"Category %d",i];
        NSString *key=i>0?@(i).stringValue:[NSString stringWithFormat:@"%C",(unichar)(i<0?NSUpArrowFunctionKey:NSDownArrowFunctionKey)];
        if(i==1)[cats addItem:NSMenuItem.separatorItem];
        NSMenuItem *item=[cats addItemWithTitle:name action:@selector(command:) keyEquivalent:key];
        item.keyEquivalentModifierMask=NSEventModifierFlagOption|NSEventModifierFlagCommand;
        item.target=self;
        item.representedObject=[NSString stringWithFormat:@"navCategory:%d",i];
    }
    [self menu:bar name:@"Help" entries:@[@[@"Interactive Guide",@"#tour",@"T"],@[@"Keyboard Shortcuts",@"#shortcuts",@""]]];
    NSApp.mainMenu=bar;
    NSApp.helpMenu=bar.itemArray.lastObject.submenu;
    NSFileManager *fm=NSFileManager.defaultManager;
    NSURL *base=[fm URLsForDirectory:NSApplicationSupportDirectory inDomains:NSUserDomainMask].firstObject;
    // Keep the distribution build independent even when both editions run
    // in the same macOS account. Never fall back to another edition's data.
#ifdef TENET_SHARED
    NSString *libraryFolder=@"Tenet Shared";
#else
    NSString *libraryFolder=@"Tenet";
#endif
    self.folder=[base URLByAppendingPathComponent:libraryFolder isDirectory:YES];
    self.file=[self.folder URLByAppendingPathComponent:@"Library.json"];
    NSError *err=nil;
    [fm createDirectoryAtURL:self.folder withIntermediateDirectories:YES attributes:@{NSFilePosixPermissions:@0700} error:&err];
    int fd=open([self.folder URLByAppendingPathComponent:@".lock"].fileSystemRepresentation,O_CREAT|O_RDWR,0600);
    if(err||fd<0||flock(fd,LOCK_EX|LOCK_NB)!=0){
        NSAlert *a=[NSAlert new];a.messageText=@"Unable to open Tenet";
        a.informativeText=err.localizedDescription?:@"Check that Tenet is not already open and that your Application Support folder is writable.";
        [a runModal];[NSApp terminate:nil];return;
    }
    NSRect screen=NSScreen.mainScreen.visibleFrame;
    NSRect frame=NSMakeRect(0,0,MIN(1290,screen.size.width*.94),MIN(850,screen.size.height*.94));
    self.window=[[NSWindow alloc] initWithContentRect:frame styleMask:NSWindowStyleMaskTitled|NSWindowStyleMaskClosable|NSWindowStyleMaskResizable|NSWindowStyleMaskMiniaturizable|NSWindowStyleMaskFullSizeContentView backing:NSBackingStoreBuffered defer:NO];
    self.window.title=@"Tenet";self.window.titleVisibility=NSWindowTitleHidden;
    self.window.titlebarAppearsTransparent=YES;self.window.minSize=NSMakeSize(890,575);
    self.window.appearance=[NSAppearance appearanceNamed:NSAppearanceNameAqua];
    self.window.delegate=self; self.window.releasedWhenClosed=NO;
    [self.window center];
    [self.window setFrameAutosaveName:@"TenetLibrary"];
    WKWebViewConfiguration *config=[WKWebViewConfiguration new];
    config.websiteDataStore=WKWebsiteDataStore.nonPersistentDataStore;
    [config.userContentController addScriptMessageHandler:self name:@"tenet"];
    self.web=[[WKWebView alloc] initWithFrame:frame configuration:config];
    self.web.navigationDelegate=self;
    self.window.contentView=self.web;
    [self.window makeFirstResponder:self.web];
    NSURL *res=NSBundle.mainBundle.resourceURL;
    [self.web loadFileURL:[res URLByAppendingPathComponent:@"index.html"] allowingReadAccessToURL:res];
    [self.window makeKeyAndOrderFront:nil];
    [NSApp activateIgnoringOtherApps:YES];
}
- (void)webView:(WKWebView *)webView didFailProvisionalNavigation:(WKNavigation *)nav withError:(NSError *)error{
    NSAlert *a=[NSAlert alertWithError:error];[a runModal];
    [NSApp terminate:nil];
}
- (void)webView:(WKWebView *)webView decidePolicyForNavigationAction:(WKNavigationAction *)action decisionHandler:(void (^)(WKNavigationActionPolicy))handler {
    if(action.targetFrame && !action.targetFrame.mainFrame && [action.request.URL.absoluteString isEqual:@"about:srcdoc"]){
        handler(WKNavigationActionPolicyAllow);
        return;
    }
    handler(action.request.URL.isFileURL && [action.request.URL.path isEqual:[NSBundle.mainBundle.resourceURL URLByAppendingPathComponent:@"index.html"].path]?WKNavigationActionPolicyAllow:WKNavigationActionPolicyCancel);
}
- (void)webViewWebContentProcessDidTerminate:(WKWebView *)webView {
    self.cloud.currentToken=nil;[self.cloud.task cancel];self.cloud.task=nil;
    self.ready=NO;[webView reload];
}
- (void)send:(NSString *)event value:(id)value {
    NSData *d=[NSJSONSerialization dataWithJSONObject:@[event,value?:NSNull.null] options:0 error:nil];
    NSString *s=[[NSString alloc] initWithData:d encoding:NSUTF8StringEncoding];
    [self.web evaluateJavaScript:[NSString stringWithFormat:@"receive(...%@)",s] completionHandler:^(id obj,NSError *error){
        if(error)NSLog(@"Tenet UI error %ld",(long)error.code);
    }];
}
- (BOOL)snapshot:(NSError **)error {
    NSFileManager *fm=NSFileManager.defaultManager;
    if(![fm fileExistsAtPath:self.file.path])return YES;
    NSString *stamp=[NSString stringWithFormat:@"Snapshot-%.3f.json",NSDate.date.timeIntervalSince1970];
    if(![fm copyItemAtURL:self.file toURL:[self.folder URLByAppendingPathComponent:stamp] error:error])return NO;
    NSArray *all=[[fm contentsOfDirectoryAtPath:self.folder.path error:nil] sortedArrayUsingSelector:@selector(compare:)];
    int count=0;
    for(NSString *n in all.reverseObjectEnumerator)
        if([n hasPrefix:@"Snapshot-"]&&[n hasSuffix:@".json"]&&++count>10)
            [fm removeItemAtURL:[self.folder URLByAppendingPathComponent:n] error:nil];
    return YES;
}
- (void)userContentController:(WKUserContentController *)controller didReceiveScriptMessage:(WKScriptMessage *)message {
    if(!message.frameInfo.mainFrame)return;
    NSDictionary *m=message.body;NSString *act=m[@"action"]; NSError *err=nil;
    if([act isEqual:@"readingSource"]){
        NSURL *list=[NSBundle.mainBundle URLForResource:@"Reading" withExtension:@"plist"];
        NSDictionary *sources=[NSDictionary dictionaryWithContentsOfURL:list error:nil];
        NSString *link=[m[@"key"] isKindOfClass:NSString.class]?sources[m[@"key"]]:nil;
        if([link hasPrefix:@"https://"])[NSWorkspace.sharedWorkspace openURL:[NSURL URLWithString:link]];
    }else if([act isEqual:@"cloudKey"]){
        [self.cloud configure:[m[@"remove"] boolValue] window:self.window];
    }else if([act isEqual:@"cloudKeyPage"]){
        [NSWorkspace.sharedWorkspace openURL:[NSURL URLWithString:@"https://platform.openai.com/api-keys"]];
    }else if([act isEqual:@"cloudRun"]){
        [self.cloud classify:m];
    }else if([act isEqual:@"cloudStop"]){
        self.cloud.currentToken=nil;[self.cloud.task cancel];self.cloud.task=nil;
    }else if([act isEqual:@"load"]){
        NSString *s=nil;
        if([NSFileManager.defaultManager fileExistsAtPath:self.file.path]){
            s=[NSString stringWithContentsOfURL:self.file encoding:NSUTF8StringEncoding error:&err];
            if(err){[self send:@"broken" value:err.localizedDescription];return;}
        }
        [self send:@"load" value:s];
    }else if([act isEqual:@"ready"]){
        self.ready=YES;
        [self send:@"cloudInitial" value:@([NSUserDefaults.standardUserDefaults boolForKey:@"OpenAIKeySaved"])];
    }else if([act isEqual:@"save"]){
        static BOOL changed=NO;
        BOOL replace=[m[@"replace"] boolValue];
        if(!changed||replace)[self snapshot:&err];
        if(!err){
            NSData *d=[m[@"data"] dataUsingEncoding:NSUTF8StringEncoding];
            if([d writeToURL:self.file options:NSDataWritingAtomic error:&err]){changed=YES;chmod(self.file.fileSystemRepresentation,0600);}
        }
        self.problem=err.localizedDescription;
        [self send:@"saved" value:@{@"revision":m[@"revision"],@"error":self.problem?:@""}];
    }else if([act isEqual:@"folder"]){
        [NSWorkspace.sharedWorkspace openURL:self.folder];
    }else if([act isEqual:@"export"]){
        NSSavePanel *panel=NSSavePanel.savePanel;panel.nameFieldStringValue=@"Tenet Backup.json";
        [panel beginSheetModalForWindow:self.window completionHandler:^(NSModalResponse result){
            if(result!=NSModalResponseOK)return;
            NSError *e=nil;
            if([panel.URL.path.stringByDeletingLastPathComponent isEqual:self.folder.path]){
                [self send:@"error" value:@"Choose a location outside the Tenet data folder."];return;
            }
            [m[@"data"] writeToURL:panel.URL atomically:YES encoding:NSUTF8StringEncoding error:&e];
            [self send:e?@"error":@"notice" value:e.localizedDescription?:@"Backup exported"];
        }];
    }else if([act isEqual:@"import"]){
        NSOpenPanel *panel=NSOpenPanel.openPanel;
        [panel beginSheetModalForWindow:self.window completionHandler:^(NSModalResponse result){
            if(result!=NSModalResponseOK)return;
            NSError *e=nil; NSString *s=[NSString stringWithContentsOfURL:panel.URL encoding:NSUTF8StringEncoding error:&e];
            [self send:e?@"error":@"import" value:e.localizedDescription?:s];
        }];
    }else if([act isEqual:@"copy"]){
        [NSPasteboard.generalPasteboard clearContents];
        [NSPasteboard.generalPasteboard setString:m[@"data"] forType:NSPasteboardTypeString];
    }else if([act isEqual:@"quit"]){
        if(self.problem){
            NSAlert *a=[NSAlert new];a.messageText=@"Some changes could not be saved.";a.informativeText=self.problem;
            [a addButtonWithTitle:@"Keep Editing"];[a addButtonWithTitle:@"Quit Without Saving"];
            if([a runModal]==NSAlertFirstButtonReturn){self.quitting=NO;[NSApp replyToApplicationShouldTerminate:NO];return;}
        }
        [NSApp replyToApplicationShouldTerminate:YES];
    }
}
- (BOOL)windowShouldClose:(NSWindow *)sender{[NSApp terminate:nil];return NO;}
- (NSApplicationTerminateReply)applicationShouldTerminate:(NSApplication *)sender{
    if(!self.ready)return NSTerminateNow;
    if(!self.quitting){
        self.quitting=YES;
        [self.web evaluateJavaScript:@"finish()" completionHandler:^(id obj,NSError *e){
            if(e){self.quitting=NO;[NSApp replyToApplicationShouldTerminate:NO];NSLog(@"%@",e);}
        }];
    }
    return NSTerminateLater;
}
@end
int main(int argc, const char *argv[]){
    @autoreleasepool {
        NSApplication *app=NSApplication.sharedApplication;
        __attribute__((objc_precise_lifetime)) Tenet *delegate=[Tenet new];app.delegate=delegate;
        [app setActivationPolicy:NSApplicationActivationPolicyRegular];
        [app run];
    }
}
