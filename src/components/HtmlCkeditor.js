//import liraries
import React, { useState, useEffect } from 'react';
import { Dimensions, Linking, Platform, useWindowDimensions } from 'react-native';
import AutoHeightWebView from 'react-native-autoheight-webview';
import RenderHtml from 'react-native-render-html';
import WebView from 'react-native-webview'

export const Html = props => {
  // console.log(props.htmlData, 'props===>dfsg')
  const webViewProps = {
    originWhitelist: "*"
  };
  const { width } = useWindowDimensions();
  const HTML = htmldata => {
    let html1 = `<!DOCTYPE html>\n
    <html>
      <head>
        <title>Context Menu</title>
        <meta http-equiv="content-type" content="text/html; charset=utf-8">
        <meta name="viewport" content="width=320, user-scalable=no">
        <style type="text/css">
        html{
          padding: 10px 10px;
        }
        body{
          font-size:10px;
          background-color:transparent;
       
        }
        .image.image_resized {
          max-width: 100%;
          display: block;
          box-sizing: border-box;
        }
        .ckeditor-text-new .image.image_resized img {
          width: 100%;
      }
      ckeditor-text-new .image img {
        display: block;
        margin: 0 auto;
        max-width: 100%;
        min-width: 100%;
    }
    .ckeditor-text-new .image-style-align-left {
      float: left;
      margin-right: var(--ck-image-style-spacing);
  }
  .ckeditor-text-new .image.image_resized {
    max-width: 100%;
    display: block;
    box-sizing: border-box;
}
    ckeditor-text-new .image-style-align-left, .ckeditor-text-new .image-style-align-right {
  clear: none;
}
.ckeditor-text-new .image {
  display: table;
  clear: both;
  text-align: center;
  margin: 0.9em auto;
  min-width: 50px;
}
       .image.image_resized img {
          width: 100%;
          object-fit: contain;
        }
      .image.image_resized>figcaption {
          display: block;
        }
        .ckeditor-text-new img {
          width: 100%;
        }
        .ckeditor-text-new a {
          word-break: break-all;
        }
        .image-style-align-left,
         .image-style-align-right {
          clear: none;
        }
        .image-style-align-right {
          float: right;
        }
       .image-style-align-left {
          float: left;
        }
  p+.image-style-align-left,
   p+.image-style-align-right,
  p+.image-style-side {
    margin-top: 0;
  }
  
  .image-inline.image-style-align-left,
  .image-inline.image-style-align-right {
    margin-top: 10px;
    margin-bottom: 10px;
  }
.image-inline.image-style-align-left {
    margin-right: 0px  ;
  }
  .table {
    margin: 0.9em auto;
    display: block;
    overflow-x: auto;
  }
  .table table {
    border-collapse: collapse;
    border-spacing: 0;
    width: 100%;
    height: 100%;
    border: 1px double hsl(0, 0%, 70%);
  }
  .table table td,
  .table table th {
    min-width: 2em;
    padding: .4em;
    border: 1px solid hsl(0, 0%, 75%);
  }
  .table table th {
    font-weight: bold;
    background: hsla(0, 0%, 0%, 5%);
  }
  [dir="rtl"] .table th {
    text-align: right;
  }
  [dir="ltr"] .table th {
    text-align: left;
  }
  .table>figcaption {
    display: table-caption;
    caption-side: top;
    word-break: break-word;
    text-align: center;
    padding: .6em;
    font-size: .75em;
    outline-offset: -1px;
  }
  .table .ck-table-resized {
    table-layout: fixed;
  }
  .table table {
    overflow: hidden;
  }
  .table td,
  .table th {
    position: relative;
  }
        </style>
       
      </head>
      <body>
      <div class='ckeditor-text-new'>
       ${htmldata}
       </div>
      </body>
    </html>
    `
    return html1
  };
  return (

    <AutoHeightWebView
      onHeightUpdated={height => console.log(height)}
      hasIframe={true}
      scalesPageToFit={false}
      enableBaseUrl={true}
      heightOffset={1}
      style={{ width: Dimensions.get('window').width - 15, marginTop: 35, opacity: 0.99, minHeight: 1 }}
      enableAnimation={true}
      animationDuration={255}
      source={{
        html: HTML(props.htmlData)
      }}
      files={[{
        href: 'cssfileaddress',
        type: 'text/css',
        rel: 'stylesheet'
      }]}
      customScript={`document.body.style.background = 'transparent';`}
      onError={() => console.log('on error')}
      onLoad={() => console.log('on load')}
      onLoadStart={() => console.log('on load start')}
      onLoadEnd={() => console.log('on load end')}
      // only on iOS
      scrollEnabled={false}
      onShouldStartLoadWithRequest={result => {
        console.log('Result=====>', result)
        const isExternalLink =
          Platform.OS === 'ios' ? result.navigationType === 'click' : true;
        if (result?.url.includes('http') && isExternalLink) {
          // Linking.canOpenURL(result.url).then(supported => {
          //   if (supported) {
          console.log('PraveenUpadhyayhb')
          Linking.openURL(result.url);
          //     }
          // });
          return false;
        }
        else if (Platform.OS === 'ios' && result?.mainDocumentURL !== 'about:blank') {
          Linking.openURL(result.mainDocumentURL);
          return false;
        }
        else {
          console.log('PraveenUpadhyayhb1677')
        }
        return true;
      }}
      customStyle={`p { font-size: 18px; } `}
    // customStyle={`p { font-size:${Platform.OS === 'android' ? '16px' : '18px'} ; } `}
    />

    // <RenderHtml
    //   contentWidth={width - 15}
    //   source={{ html: `${props.htmlData}` }}
    // defaultWebViewProps={webViewProps}
    // />
    // <RenderHtml
    //   source={{ html: props.htmlData }}
    //   contentWidth={Dimensions.get('window') - 15}
    //   WebView={WebView}
    //   defaultWebViewProps={webViewProps}
    // />
  );
};
