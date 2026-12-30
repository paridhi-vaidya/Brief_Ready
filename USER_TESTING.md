# BriefReady --- User Testing and Feedback

## 1. Purpose

This document records functional checks performed on the BriefReady MVP.
Results are separated by environment. A test is marked **Verified** only
where the result was actually observed. Items marked **Pending** must be
run before claiming full end-to-end verification.

## 2. Test environment

-   Product: BriefReady
-   Frontend: https://brief-ready-frontend-4dq2.onrender.com
-   Backend health endpoint:
    https://briefready-backend-k50bpuzac-paridhi-atelier.vercel.app/api/health
-   Frontend hosting: Render
-   Backend hosting: Vercel
-   Database: TiDB Cloud Starter
-   Browsers used during development: Chrome / Microsoft Edge
-   Development tools: VS Code and browser developer tools

## 3. Functional test cases

  -------------------------------------------------------------------------------------------------------
  ID                Test scenario        Expected result     Recorded result / status
  ----------------- -------------------- ------------------- --------------------------------------------
  TC-01             Submit a realistic   The app displays a  Analysis output was displayed and the
                    project request for  structured brief    classifications were reviewed during
                    analysis             with requirement    development --- **Verified locally**
                                         categories and      
                                         supporting sections 

  TC-02             Submit an empty      The app prevents    Empty-input validation was observed during
                    request              analysis and        development --- **Verified locally**
                                         displays validation 
                                         feedback            

  TC-03             Edit generated brief The user can modify Editing was tested during development ---
                    content              the generated brief **Verified locally**

  TC-04             Update               The displayed       Progress-bar behavior was tested during
                    milestone/progress   progress            development --- **Verified locally**
                    information          information updates 
                                         after editing       

  TC-05             Save a brief and     The saved brief     Browser-local save/persistence was tested
                    refresh the page     remains available   during development. Verify deployed database
                                         after refresh       persistence separately --- **Partially
                                                             verified**

  TC-06             Delete a saved brief The deleted brief   Local deletion persistence was tested during
                    and refresh          remains deleted     development. Verify deployed API deletion
                                                             separately --- **Partially verified**

  TC-07             Check backend health API responds        Success response was observed:
                    endpoint             successfully and    `Backend and TiDB connected successfully.`
                                         confirms database   --- **Verified on deployment**
                                         connectivity        

  TC-08             Retrieve saved       API returns a list  The endpoint returned an empty array when no
                    briefs from the API  of saved briefs     records existed --- **Verified on
                                                             deployment**

  TC-09             Save a brief through POST request        Earlier deployment testing encountered a
                    the deployed         succeeds and the    Vercel authentication redirect. A successful
                    frontend             new brief is        post-fix save was not conclusively recorded
                                         returned/stored     --- **Pending final retest**

  TC-10             Delete a brief       DELETE request      **Pending final retest**
                    through the deployed succeeds and the    
                    frontend             item remains absent 
                                         after refresh       

  TC-11             Copy the generated   The brief is copied Run and record before claiming completion
                    brief                to the clipboard    --- **Pending**

  TC-12             Test a long or       The app separates   Run with a fresh test request and record
                    ambiguous client     known details from  observations --- **Pending**
                    request              uncertain/missing   
                                         details without     
                                         presenting          
                                         assumptions as      
                                         confirmed           
  -------------------------------------------------------------------------------------------------------

## 4. Sample test input

Use this request for repeatable testing:

> I want to build a modern online learning platform for college
> students. It should include student registration and login, course
> listings, video lectures, downloadable study materials, quizzes, and
> progress tracking. Teachers should be able to upload courses and
> manage study materials. There should also be an admin dashboard to
> manage students and teachers. The website must work smoothly on mobile
> phones and desktops. I want to launch it as soon as possible, but the
> exact budget and deadline are not decided yet.

Expected observations: - Clearly stated features should appear as
confirmed requirements. - "As soon as possible" should be treated as an
unclear timeline, not a confirmed launch date. - Budget and exact
deadline should be identified as missing decisions. - Clarifying
questions should ask the client to confirm the missing information.

## 5. Feedback record

No formal external-user feedback or structured participant survey has
been provided in the project information available for this document. Do
not invent participant names, ratings, quotes or feedback.

Add feedback here only after a real person has tried the product: -
Tester / role: - Date: - Task attempted: - What worked: - Issue or
confusion: - Suggested improvement: - Change made (if any):

## 6. Final deployment retest checklist

Complete these checks on the live website before submission: 1. Open the
live frontend and analyze the sample request. 2. Save the generated
brief. 3. Refresh the page and confirm the saved brief is still present.
4. Delete that brief. 5. Refresh again and confirm it remains deleted.
6. Copy the brief and paste it into a text editor to verify clipboard
behavior. 7. Record the date, browser and actual outcome for each check.

Only change a Pending status to Verified after observing the successful
result. If a test fails, record the failure and the fix rather than
hiding it.
