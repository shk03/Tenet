#import <Cocoa/Cocoa.h>
int main(){@autoreleasepool{
NSBitmapImageRep *bmp=[[NSBitmapImageRep alloc] initWithBitmapDataPlanes:nil pixelsWide:1024 pixelsHigh:1024 bitsPerSample:8 samplesPerPixel:4 hasAlpha:YES isPlanar:NO colorSpaceName:NSDeviceRGBColorSpace bytesPerRow:0 bitsPerPixel:0];
NSGraphicsContext.currentContext=[NSGraphicsContext graphicsContextWithBitmapImageRep:bmp];
NSBezierPath *path=[NSBezierPath bezierPathWithRoundedRect:NSMakeRect(95,95,834,834) xRadius:192 yRadius:192];
[path addClip];
[[[NSGradient alloc] initWithStartingColor:[NSColor colorWithRed:.25 green:.39 blue:.315 alpha:1] endingColor:[NSColor colorWithRed:.095 green:.22 blue:.18 alpha:1]] drawInRect:NSMakeRect(0,0,1024,1024) angle:270];
[[NSColor colorWithRed:1 green:.78 blue:.46 alpha:1] setFill];
[[NSBezierPath bezierPathWithOvalInRect:NSMakeRect(403,481,218,218)] fill];
[[NSColor colorWithRed:1 green:.97 blue:.84 alpha:1] setStroke];
for(int j=0;j<3;j++){
 NSBezierPath *p=[NSBezierPath bezierPath];p.lineWidth=34;p.lineCapStyle=NSLineCapStyleRound;
 [p moveToPoint:NSMakePoint(238+j*16,524-j*84)];
 [p curveToPoint:NSMakePoint(512,398-j*83) controlPoint1:NSMakePoint(350,518-j*84) controlPoint2:NSMakePoint(453,455-j*83)];
 [p curveToPoint:NSMakePoint(786-j*16,524-j*84) controlPoint1:NSMakePoint(571,455-j*83) controlPoint2:NSMakePoint(674,518-j*84)];[p stroke];
}
[[bmp representationUsingType:NSBitmapImageFileTypePNG properties:@{}] writeToFile:@"../icon.png" atomically:YES];
}}
