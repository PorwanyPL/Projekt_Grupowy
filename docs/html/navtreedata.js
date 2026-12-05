/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "SocialContent", "index.html", [
    [ "Sekcje", "topics.html", "topics" ],
    [ "Przestrzenie nazw", "namespaces.html", [
      [ "Lista przestrzeni nazw", "namespaces.html", "namespaces_dup" ],
      [ "Składowe przestrzeni nazw", "namespacemembers.html", [
        [ "Wszystko", "namespacemembers.html", "namespacemembers_dup" ],
        [ "Funkcje", "namespacemembers_func.html", "namespacemembers_func" ],
        [ "Zmienne", "namespacemembers_vars.html", null ],
        [ "Definicje typów", "namespacemembers_type.html", null ],
        [ "Wyliczenia", "namespacemembers_enum.html", null ]
      ] ]
    ] ],
    [ "Klasy", "annotated.html", [
      [ "Lista klas", "annotated.html", "annotated_dup" ],
      [ "Indeks klas", "classes.html", null ],
      [ "Hierarchia klas", "hierarchy.html", "hierarchy" ],
      [ "Składowe klas", "functions.html", [
        [ "Wszystko", "functions.html", "functions_dup" ],
        [ "Funkcje", "functions_func.html", "functions_func" ],
        [ "Zmienne", "functions_vars.html", "functions_vars" ],
        [ "Definicje typów", "functions_type.html", null ],
        [ "Właściwości", "functions_prop.html", "functions_prop" ],
        [ "Powiązane symbole", "functions_rela.html", null ]
      ] ]
    ] ],
    [ "Pliki", "files.html", [
      [ "Lista plików", "files.html", "files_dup" ],
      [ "Składowe plików", "globals.html", [
        [ "Wszystko", "globals.html", "globals_dup" ],
        [ "Funkcje", "globals_func.html", null ],
        [ "Zmienne", "globals_vars.html", null ],
        [ "Definicje typów", "globals_type.html", null ],
        [ "Wyliczenia", "globals_enum.html", null ],
        [ "Wartości wyliczeń", "globals_eval.html", null ],
        [ "Definicje", "globals_defs.html", "globals_defs" ]
      ] ]
    ] ]
  ] ]
];

var NAVTREEINDEX =
[
"_8_n_e_t_core_app_00_version_0av8_80_8_assembly_attributes_8cs.html",
"_tracelogging_8h.html#a196402fb0c56577bf19490eeeba520b0",
"_tracelogging_8h.html#aa5ae5bd1a0faef6aea0b1bb44b421dca",
"class_social_content_1_1_api_1_1_controllers_1_1_manager_users_controller.html#a6d7715f458fa8b689f3e1a55a3ce4d61",
"class_social_content_1_1_api_1_1_domain_1_1_entities_1_1_conversation_participant.html#a969d45a66e1681d7359833156a4ec2bf",
"class_social_content_1_1_api_1_1_domain_1_1_entities_1_1_social_account.html#a51e9175783547417fb851967f1e8b437",
"class_social_content_1_1_api_1_1_dtos_1_1_social_account_write_dto.html#a1e69ae2196764c37e49de1d859454531",
"class_social_content_1_1_api_1_1_services_1_1_media_service.html#afb67d27400ac02c3cdd9a847280293a2",
"classflutter_1_1_binary_messenger_impl.html#aebb45a38d8523594c334cd0117a3d3ac",
"classflutter_1_1_event_sink.html#aa1fc3b344f5804b603af87589b54bbc0",
"classflutter_1_1_method_result_functions.html#ab4b3fba789aee80815d1dcd3850c5445",
"classflutter_1_1internal_1_1_reply_manager.html#afd5b81ddd3782758a2d7b3761cea114b",
"classwil_1_1_trace_logging_provider.html#a246cafa5574e45c07c26330a9780077a",
"classwil_1_1iterable__range__nothrow_1_1iterable__iterator__nothrow.html#a784c2eb1131f8a4d016ce70a906aad34",
"classwil_1_1unique__com__token.html#a580ce07dd8ecedd343e5002b78045ee0",
"classwil_1_1wrl__factory__for__winrt__com__class.html#ae3d4cde4be177d907999fe4e5a6e326c",
"functions_k.html",
"interface_social_content_1_1_api_1_1_services_1_1_i_post_publisher.html#ab50ad44ab30c92fd7d05bf9b17c0426e",
"namespacemembers_func_v.html",
"namespacewil_1_1details.html#a20d9d50b9832a383b504a64428d98dbc",
"structwil_1_1_two_phase_h_string_constructor.html#a9ab074546fa51e9291de73797663cf70",
"winrt_8h.html#a0ca880dedeac0678b4e50c8a74338f06"
];

const SYNCONMSG = 'kliknij żeby wyłączyć pokazywanie otwartego elementu w drzewie zawartości';
const SYNCOFFMSG = 'kliknij żeby włączyć pokazywanie otwartego elementu w drzewie zawartości';
const LISTOFALLMEMBERS = 'Lista wszystkich składowych';