#import <Cocoa/Cocoa.h>
#import <stdio.h>

// Only ever stop the exact installation being upgraded. Let the app handle
// pending edits and refuse to replace it if the user cancels termination.
int main(int argc, const char *argv[]) {
    @autoreleasepool {
        if(argc!=4) return 2;
        NSString *operation=@(argv[1]), *destination=@(argv[2]), *argument=@(argv[3]);
        if([operation isEqual:@"quit"]){
            for(NSRunningApplication *app in [NSRunningApplication runningApplicationsWithBundleIdentifier:@"local.tenet.lessonbook"]){
                if(![app.bundleURL.path.stringByResolvingSymlinksInPath isEqual:destination.stringByResolvingSymlinksInPath])continue;
                if(![app terminate])return 3;
                for(int i=0;i<200 && !app.terminated;i++)
                    [NSRunLoop.currentRunLoop runUntilDate:[NSDate dateWithTimeIntervalSinceNow:.1]];
                if(!app.terminated)return 4;
                if(![NSFileManager.defaultManager createFileAtPath:argument contents:nil attributes:nil])return 5;
            }
            return 0;
        }
        if(![operation isEqual:@"swap"])return 2;
        if(renamex_np(argument.fileSystemRepresentation,destination.fileSystemRepresentation,RENAME_SWAP)){
            perror("Could not exchange app bundles");
            return 6;
        }
        return 0;
    }
}
