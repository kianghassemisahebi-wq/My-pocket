<?php

/*
	The Send Mail php Script for Contact Form
	Server-side data validation is also added for good data validation.
*/

$name = $_POST['name'];
$email = $_POST['email'];
$note = $_POST['note'];

if( $name == '' || $email == '' || filter_var($email, FILTER_VALIDATE_EMAIL) == false ){
	// Set a 400 (bad request) response code and exit.
	http_response_code(400);
}
else{

	$formcontent="name: $name\email: $email\n\nnote:\n$note";

	
	$recipient = "info@mypocket.com";

	$mailheader = "From:$email\r\n";

	if( mail($recipient, 'new email in website', $formcontent, $mailheader) ){
		// Set a 200 (okay) response code.
		http_response_code(200);
	}
	else{
		// Set a 500 (internal server error) response code.
		http_response_code(500);
	}
}

?>